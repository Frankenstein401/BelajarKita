import { Test, TestingModule } from '@nestjs/testing';
import { AttemptController } from './attempt.controller.js';
import { AttemptService } from './attempt.service.js';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { vi, describe, beforeEach, it, expect } from 'vitest';

describe('AttemptController', () => {
  let controller: AttemptController;
  let attemptService: any;

  beforeEach(async () => {
    attemptService = {
      startAttempt: vi.fn(),
      getMyAttempts: vi.fn(),
      getAttemptDetail: vi.fn(),
      getAttemptExam: vi.fn(),
      saveAnswer: vi.fn(),
      getAnswers: vi.fn(),
      submitAttempt: vi.fn(),
      getReview: vi.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [AttemptController],
      providers: [
        { provide: AttemptService, useValue: attemptService },
        { provide: JwtService, useValue: { verifyAsync: vi.fn() } },
        { provide: ConfigService, useValue: { get: vi.fn() } },
      ],
    }).compile();

    controller = module.get<AttemptController>(AttemptController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should delegate startAttempt to attemptService', async () => {
    attemptService.startAttempt.mockResolvedValue({ id: 501 });
    const res = await controller.startAttempt(10, { packageId: 1 });
    expect(attemptService.startAttempt).toHaveBeenCalledWith(10, 1);
    expect(res.id).toBe(501);
  });

  it('should delegate submitAttempt to attemptService', async () => {
    attemptService.submitAttempt.mockResolvedValue({ id: 501, status: 'EVALUATED' });
    const res = await controller.submitAttempt(10, 501);
    expect(attemptService.submitAttempt).toHaveBeenCalledWith(10, 501);
    expect(res.status).toBe('EVALUATED');
  });
});
