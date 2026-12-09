import { Test, TestingModule } from '@nestjs/testing';
import { TryoutController } from './tryout.controller.js';
import { TryoutService } from './tryout.service.js';
import { AttemptService } from '../attempt/attempt.service.js';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { vi, describe, beforeEach, it, expect } from 'vitest';

describe('TryoutController', () => {
  let controller: TryoutController;
  let tryoutService: any;
  let attemptService: any;

  beforeEach(async () => {
    tryoutService = {
      getPrograms: vi.fn(),
      createProgram: vi.fn(),
      updateProgram: vi.fn(),
      getPackages: vi.fn(),
      getPackageDetail: vi.fn(),
      createPackage: vi.fn(),
      updatePackage: vi.fn(),
      deletePackage: vi.fn(),
      getLeaderboard: vi.fn(),
      createSubtest: vi.fn(),
      getSubtests: vi.fn(),
      updateSubtest: vi.fn(),
      deleteSubtest: vi.fn(),
      createQuestion: vi.fn(),
      getQuestionsBySubtest: vi.fn(),
      updateQuestion: vi.fn(),
      deleteQuestion: vi.fn(),
      updateOption: vi.fn(),
    };

    attemptService = {
      startAttempt: vi.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [TryoutController],
      providers: [
        { provide: TryoutService, useValue: tryoutService },
        { provide: AttemptService, useValue: attemptService },
        { provide: JwtService, useValue: { verifyAsync: vi.fn() } },
        { provide: ConfigService, useValue: { get: vi.fn() } },
      ],
    }).compile();

    controller = module.get<TryoutController>(TryoutController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should delegate getPrograms to tryoutService', async () => {
    tryoutService.getPrograms.mockResolvedValue({ data: [], total: 0 });
    const res = await controller.getPrograms('1', '10');
    expect(tryoutService.getPrograms).toHaveBeenCalledWith(1, 10);
    expect(res.total).toBe(0);
  });

  it('should delegate startAttemptFromPackage to attemptService', async () => {
    attemptService.startAttempt.mockResolvedValue({ id: 1, packageId: 5 });
    const res = await controller.startAttemptFromPackage(10, 5);
    expect(attemptService.startAttempt).toHaveBeenCalledWith(10, 5);
    expect(res.id).toBe(1);
  });
});
