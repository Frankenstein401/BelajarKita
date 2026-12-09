import { Test, TestingModule } from '@nestjs/testing';
import {
  BadRequestException,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { TryoutService } from './tryout.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { QuestionType, TryoutAttemptStatus } from '../generated/prisma/enums.js';
import { vi, describe, beforeEach, it, expect } from 'vitest';

describe('TryoutService', () => {
  let service: TryoutService;
  let prisma: any;

  beforeEach(async () => {
    prisma = {
      learningProgram: {
        findMany: vi.fn(),
        findUnique: vi.fn(),
        create: vi.fn(),
        update: vi.fn(),
        count: vi.fn(),
      },
      tryoutPackage: {
        findMany: vi.fn(),
        findUnique: vi.fn(),
        create: vi.fn(),
        update: vi.fn(),
        count: vi.fn(),
      },
      tryoutSubtest: {
        findMany: vi.fn(),
        findUnique: vi.fn(),
        create: vi.fn(),
        update: vi.fn(),
      },
      tryoutQuestion: {
        findMany: vi.fn(),
        findUnique: vi.fn(),
        create: vi.fn(),
        update: vi.fn(),
      },
      tryoutOption: {
        findUnique: vi.fn(),
        update: vi.fn(),
      },
      userTryoutAttempt: {
        findMany: vi.fn(),
        count: vi.fn(),
      },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TryoutService,
        {
          provide: PrismaService,
          useValue: prisma,
        },
      ],
    }).compile();

    service = module.get<TryoutService>(TryoutService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('LearningProgram', () => {
    it('should create learning program with auto-generated slug', async () => {
      prisma.learningProgram.findUnique.mockResolvedValue(null);
      prisma.learningProgram.create.mockResolvedValue({
        id: 1,
        name: 'UTBK SNBT 2026',
        slug: 'utbk-snbt-2026',
      });

      const result = await service.createProgram({ name: 'UTBK SNBT 2026' });
      expect(result.slug).toBe('utbk-snbt-2026');
    });

    it('should reject duplicate program slug with ConflictException', async () => {
      prisma.learningProgram.findUnique.mockResolvedValue({ id: 1, slug: 'utbk-snbt' });

      await expect(
        service.createProgram({ name: 'UTBK SNBT', slug: 'utbk-snbt' }),
      ).rejects.toThrow(ConflictException);
    });
  });

  describe('TryoutPackage', () => {
    it('should reject package creation when endTime < startTime', async () => {
      await expect(
        service.createPackage({
          programId: 1,
          title: 'Invalid Package',
          description: 'Desc',
          totalDurationMinutes: 60,
          startTime: '2026-12-10T10:00:00Z',
          endTime: '2026-12-01T10:00:00Z',
        }),
      ).rejects.toThrow(BadRequestException);
    });

    it('should throw NotFoundException when program does not exist', async () => {
      prisma.learningProgram.findUnique.mockResolvedValue(null);

      await expect(
        service.createPackage({
          programId: 99,
          title: 'Tryout 1',
          description: 'Desc',
          totalDurationMinutes: 60,
        }),
      ).rejects.toThrow(NotFoundException);
    });
  });

  describe('TryoutQuestion', () => {
    it('should reject MULTIPLE_CHOICE question with 0 correct options', async () => {
      await expect(
        service.createQuestion(1, {
          questionText: 'Q1',
          questionType: QuestionType.MULTIPLE_CHOICE,
          options: [
            { optionLabel: 'A', optionText: '1', isCorrect: false },
            { optionLabel: 'B', optionText: '2', isCorrect: false },
          ],
        }),
      ).rejects.toThrow(BadRequestException);
    });

    it('should reject MULTIPLE_CHOICE question with >1 correct options', async () => {
      await expect(
        service.createQuestion(1, {
          questionText: 'Q1',
          questionType: QuestionType.MULTIPLE_CHOICE,
          options: [
            { optionLabel: 'A', optionText: '1', isCorrect: true },
            { optionLabel: 'B', optionText: '2', isCorrect: true },
          ],
        }),
      ).rejects.toThrow(BadRequestException);
    });

    it('should create COMPLEX_MULTIPLE_CHOICE question with multiple correct options', async () => {
      prisma.tryoutSubtest.findUnique.mockResolvedValue({ id: 1, deletedAt: null });
      prisma.tryoutQuestion.create.mockResolvedValue({
        id: 10,
        questionType: QuestionType.COMPLEX_MULTIPLE_CHOICE,
        options: [],
      });

      const res = await service.createQuestion(1, {
        questionText: 'Q Complex',
        questionType: QuestionType.COMPLEX_MULTIPLE_CHOICE,
        options: [
          { optionLabel: 'A', optionText: '1', isCorrect: true },
          { optionLabel: 'B', optionText: '2', isCorrect: true },
        ],
      });

      expect(res.id).toBe(10);
    });

    it('should sanitize explanationText and isCorrect when listing questions by subtest', async () => {
      prisma.tryoutSubtest.findUnique.mockResolvedValue({ id: 1, deletedAt: null });
      prisma.tryoutQuestion.findMany.mockResolvedValue([
        {
          id: 201,
          questionText: '2 + 2?',
          explanationText: 'Secret explanation',
          options: [
            { id: 301, optionLabel: 'A', optionText: '4', isCorrect: true },
            { id: 302, optionLabel: 'B', optionText: '5', isCorrect: false },
          ],
        },
      ]);

      const res = await service.getQuestionsBySubtest(1);
      expect(res[0].explanationText).toBeUndefined();
      expect(res[0].options[0].isCorrect).toBeUndefined();
      expect(res[0].options[1].isCorrect).toBeUndefined();
    });
  });

  describe('Leaderboard', () => {
    it('should rank by totalScore DESC and break ties by durationMs ASC', async () => {
      prisma.tryoutPackage.findUnique.mockResolvedValue({ id: 1, deletedAt: null });
      const base = new Date('2026-11-21T08:00:00.000Z').getTime();
      prisma.userTryoutAttempt.findMany.mockResolvedValue([
        {
          id: 1,
          userId: 10,
          status: TryoutAttemptStatus.EVALUATED,
          totalScore: 90,
          startedAt: new Date(base),
          finishedAt: new Date(base + 50000), // 50s
          user: { username: 'slower' },
        },
        {
          id: 2,
          userId: 11,
          status: TryoutAttemptStatus.EVALUATED,
          totalScore: 90,
          startedAt: new Date(base),
          finishedAt: new Date(base + 49500), // 49.5s (faster by 500ms)
          user: { username: 'faster' },
        },
        {
          id: 3,
          userId: 12,
          status: TryoutAttemptStatus.EVALUATED,
          totalScore: 95,
          startedAt: new Date(base),
          finishedAt: new Date(base + 80000),
          user: { username: 'top' },
        },
      ]);
      prisma.userTryoutAttempt.count.mockResolvedValue(3);

      const res = await service.getLeaderboard(1, { page: 1, limit: 10 });

      expect(res.data).toHaveLength(3);
      expect(res.data[0].username).toBe('top');
      expect(res.data[0].rank).toBe(1);
      expect(res.data[1].username).toBe('faster');
      expect(res.data[1].rank).toBe(2);
      expect(res.data[2].username).toBe('slower');
      expect(res.data[2].rank).toBe(3);
    });
  });
});
