import { Test, TestingModule } from '@nestjs/testing';
import {
  BadRequestException,
  ForbiddenException,
  NotFoundException,
} from '@nestjs/common';
import { AttemptService } from './attempt.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { TryoutAttemptStatus } from '../generated/prisma/enums.js';
import { vi, describe, beforeEach, it, expect } from 'vitest';

describe('AttemptService', () => {
  let service: AttemptService;
  let prisma: any;

  beforeEach(async () => {
    prisma = {
      tryoutPackage: {
        findUnique: vi.fn(),
      },
      tryoutOption: {
        findUnique: vi.fn(),
      },
      tryoutQuestion: {
        findUnique: vi.fn(),
      },
      userTryoutAttempt: {
        findUnique: vi.fn(),
        findFirst: vi.fn(),
        findMany: vi.fn(),
        create: vi.fn(),
        update: vi.fn(),
        count: vi.fn(),
      },
      userTryoutAnswer: {
        findMany: vi.fn(),
        upsert: vi.fn(),
      },
      $transaction: vi.fn(async (cb) => cb(prisma)),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AttemptService,
        {
          provide: PrismaService,
          useValue: prisma,
        },
      ],
    }).compile();

    service = module.get<AttemptService>(AttemptService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('startAttempt', () => {
    it('should throw BadRequestException if package schedule is in the future', async () => {
      prisma.tryoutPackage.findUnique.mockResolvedValue({
        id: 1,
        isActive: true,
        startTime: new Date(Date.now() + 86400000),
        endTime: new Date(Date.now() + 172800000),
        deletedAt: null,
      });

      await expect(service.startAttempt(10, 1)).rejects.toThrow(BadRequestException);
    });

    it('should resume existing ongoing attempt idempotently', async () => {
      prisma.tryoutPackage.findUnique.mockResolvedValue({
        id: 1,
        isActive: true,
        startTime: null,
        endTime: null,
        deletedAt: null,
      });
      prisma.userTryoutAttempt.findFirst.mockResolvedValue({
        id: 501,
        userId: 10,
        packageId: 1,
        status: TryoutAttemptStatus.ONGOING,
      });

      const res = await service.startAttempt(10, 1);
      expect(res.id).toBe(501);
      expect(prisma.userTryoutAttempt.create).not.toHaveBeenCalled();
    });

    it('should reject concurrent duplicate startAttempt calls for the same user and package', async () => {
      prisma.tryoutPackage.findUnique.mockResolvedValue({
        id: 1,
        isActive: true,
        startTime: null,
        endTime: null,
        deletedAt: null,
      });

      let resolveFindFirst!: (v: null) => void;
      prisma.userTryoutAttempt.findFirst.mockImplementationOnce(
        () => new Promise((resolve) => { resolveFindFirst = resolve; }),
      );
      prisma.userTryoutAttempt.create.mockResolvedValue({
        id: 502,
        userId: 10,
        packageId: 1,
        status: TryoutAttemptStatus.ONGOING,
      });

      const firstCall = service.startAttempt(10, 1);
      // Wait microtask tick so firstCall reaches findFirst after acquiring activeStarts lock
      await Promise.resolve();
      await expect(service.startAttempt(10, 1)).rejects.toThrow(BadRequestException);

      resolveFindFirst(null);
      const created = await firstCall;
      expect(created.id).toBe(502);
    });
  });

  describe('getAttemptExam (Candidate Sanitization)', () => {
    it('should strip explanationText and option isCorrect during ongoing exam', async () => {
      prisma.userTryoutAttempt.findUnique.mockResolvedValue({
        id: 501,
        userId: 10,
        packageId: 1,
        status: TryoutAttemptStatus.ONGOING,
        startedAt: new Date(),
        tryoutPackage: {
          id: 1,
          totalDurationMinutes: 60,
          subtests: [
            {
              id: 1,
              questions: [
                {
                  id: 10,
                  questionText: '2 + 2 = ?',
                  explanationText: 'Secret key: 4',
                  options: [
                    { id: 100, optionLabel: 'A', optionText: '3', isCorrect: false },
                    { id: 101, optionLabel: 'B', optionText: '4', isCorrect: true },
                  ],
                },
              ],
            },
          ],
        },
      });

      const res = await service.getAttemptExam(10, 501);
      const q = res.subtests[0].questions[0];
      expect(q.explanationText).toBeUndefined();
      expect(q.options[0].isCorrect).toBeUndefined();
      expect(q.options[1].isCorrect).toBeUndefined();
    });
  });

  describe('saveAnswer', () => {
    it('should reject saving answer after attempt time limit expired', async () => {
      prisma.userTryoutAttempt.findUnique.mockResolvedValue({
        id: 501,
        userId: 10,
        status: TryoutAttemptStatus.ONGOING,
        startedAt: new Date(Date.now() - 150 * 60 * 1000),
        tryoutPackage: { totalDurationMinutes: 120 },
      });

      await expect(
        service.saveAnswer(10, 501, { questionId: 1, selectedOptionId: 2 }),
      ).rejects.toThrow(BadRequestException);
    });

    it('should reject saving option that belongs to another question', async () => {
      prisma.userTryoutAttempt.findUnique.mockResolvedValue({
        id: 501,
        userId: 10,
        status: TryoutAttemptStatus.ONGOING,
        startedAt: new Date(),
        tryoutPackage: { totalDurationMinutes: 120 },
      });
      prisma.tryoutOption.findUnique.mockResolvedValue({
        id: 99,
        questionId: 2,
        deletedAt: null,
      });

      await expect(
        service.saveAnswer(10, 501, { questionId: 1, selectedOptionId: 99 }),
      ).rejects.toThrow(BadRequestException);
    });

    it('should reject saving question belonging to a different tryout package', async () => {
      prisma.userTryoutAttempt.findUnique.mockResolvedValue({
        id: 501,
        userId: 10,
        packageId: 1,
        status: TryoutAttemptStatus.ONGOING,
        startedAt: new Date(),
        tryoutPackage: { totalDurationMinutes: 120 },
      });
      prisma.tryoutOption.findUnique.mockResolvedValue({
        id: 99,
        questionId: 1,
        deletedAt: null,
        question: { subtest: { packageId: 2 } }, // Different package!
      });

      await expect(
        service.saveAnswer(10, 501, { questionId: 1, selectedOptionId: 99 }),
      ).rejects.toThrow(BadRequestException);
    });
  });

  describe('submitAttempt & Concurrency Lock', () => {
    it('should calculate weighted score accurately upon submission', async () => {
      prisma.userTryoutAttempt.findUnique.mockResolvedValue({
        id: 501,
        userId: 10,
        status: TryoutAttemptStatus.ONGOING,
        answers: [
          { isCorrect: true, question: { difficultyWeight: 1.5 } },
          { isCorrect: true, question: { difficultyWeight: 2.0 } },
          { isCorrect: false, question: { difficultyWeight: 3.0 } },
        ],
      });
      prisma.userTryoutAttempt.update.mockImplementation(async ({ data }: any) => ({
        id: 501,
        ...data,
      }));

      const res = await service.submitAttempt(10, 501);
      expect(res.status).toBe(TryoutAttemptStatus.EVALUATED);
      expect(res.totalScore).toBe(3.5);
      expect(res.totalCorrect).toBe(2);
      expect(res.totalWrong).toBe(1);
    });

    it('should prevent concurrent duplicate submissions with single-evaluation lock', async () => {
      let resolveFirstTx!: () => void;
      const slowTxPromise = new Promise<void>((resolve) => {
        resolveFirstTx = resolve;
      });

      prisma.$transaction.mockImplementationOnce(async () => {
        await slowTxPromise;
        return {
          id: 501,
          status: TryoutAttemptStatus.EVALUATED,
          totalScore: 10,
        };
      });

      const firstCall = service.submitAttempt(10, 501);
      // Concurrent second tab call while first is still inside transaction
      await expect(service.submitAttempt(10, 501)).rejects.toThrow(BadRequestException);

      resolveFirstTx();
      const firstResult = await firstCall;
      expect(firstResult.status).toBe(TryoutAttemptStatus.EVALUATED);
    });

    it('should handle Prisma P2025 optimistic lock collision gracefully as BadRequestException', async () => {
      prisma.userTryoutAttempt.findUnique.mockResolvedValue({
        id: 501,
        userId: 10,
        status: TryoutAttemptStatus.ONGOING,
        answers: [],
      });
      prisma.userTryoutAttempt.update.mockRejectedValue({ code: 'P2025' });

      await expect(service.submitAttempt(10, 501)).rejects.toThrow(BadRequestException);
    });
  });

  describe('getReview', () => {
    it('should forbid review while attempt is still ONGOING', async () => {
      prisma.userTryoutAttempt.findUnique.mockResolvedValue({
        id: 501,
        userId: 10,
        status: TryoutAttemptStatus.ONGOING,
      });

      await expect(service.getReview(10, 501)).rejects.toThrow(ForbiddenException);
    });

    it('should throw NotFoundException when attempt does not exist', async () => {
      prisma.userTryoutAttempt.findUnique.mockResolvedValue(null);
      await expect(service.getReview(10, 999)).rejects.toThrow(NotFoundException);
    });
  });
});
