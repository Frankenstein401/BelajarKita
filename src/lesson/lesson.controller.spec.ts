import { Test, TestingModule } from '@nestjs/testing';
import { LessonController } from './lesson.controller.js';
import { LessonService } from './lesson.service.js';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { LessonBlockType } from '../generated/prisma/enums.js';
import { describe, it, expect, beforeEach, vi } from 'vitest';

describe('LessonController', () => {
  let controller: LessonController;
  let service: {
    createLesson: any;
    findOne: any;
    updateLesson: any;
    deleteLesson: any;
    createBlock: any;
    updateBlock: any;
    deleteBlock: any;
    reorderBlocks: any;
    updateWatchProgress: any;
    markAsCompleted: any;
    calculateCoursePercentage: any;
    getUserCourseProgress: any;
  };

  beforeEach(async () => {
    service = {
      createLesson: vi.fn(),
      findOne: vi.fn(),
      updateLesson: vi.fn(),
      deleteLesson: vi.fn(),
      createBlock: vi.fn(),
      updateBlock: vi.fn(),
      deleteBlock: vi.fn(),
      reorderBlocks: vi.fn(),
      updateWatchProgress: vi.fn(),
      markAsCompleted: vi.fn(),
      calculateCoursePercentage: vi.fn(),
      getUserCourseProgress: vi.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [LessonController],
      providers: [
        {
          provide: LessonService,
          useValue: service,
        },
        {
          provide: JwtService,
          useValue: {
            verifyAsync: vi.fn(),
          },
        },
        {
          provide: ConfigService,
          useValue: {
            get: vi.fn().mockReturnValue('test_secret'),
          },
        },
      ],
    }).compile();

    controller = module.get<LessonController>(LessonController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should call createLesson', async () => {
    const dto = { title: 'Lesson 1' };
    service.createLesson.mockResolvedValueOnce({ id: 100, ...dto });
    const result = await controller.createLesson(10, dto);
    expect(service.createLesson).toHaveBeenCalledWith(10, dto);
    expect(result).toEqual({ id: 100, ...dto });
  });

  it('should call getLesson', async () => {
    service.findOne.mockResolvedValueOnce({ id: 100 });
    const result = await controller.getLesson(100);
    expect(service.findOne).toHaveBeenCalledWith(100);
    expect(result).toEqual({ id: 100 });
  });

  it('should call updateLesson', async () => {
    const dto = { title: 'Updated' };
    service.updateLesson.mockResolvedValueOnce({ id: 100, ...dto });
    const result = await controller.updateLesson(100, dto);
    expect(service.updateLesson).toHaveBeenCalledWith(100, dto);
    expect(result).toEqual({ id: 100, ...dto });
  });

  it('should call deleteLesson', async () => {
    service.deleteLesson.mockResolvedValueOnce({ id: 100, deletedAt: new Date() });
    const result = await controller.deleteLesson(100);
    expect(service.deleteLesson).toHaveBeenCalledWith(100);
    expect(result.deletedAt).toBeDefined();
  });

  it('should call createBlock', async () => {
    const dto = { blockType: LessonBlockType.TEXT, textContent: 'Hello' };
    service.createBlock.mockResolvedValueOnce({ id: 501, ...dto });
    const result = await controller.createBlock(100, dto);
    expect(service.createBlock).toHaveBeenCalledWith(100, dto);
    expect(result).toEqual({ id: 501, ...dto });
  });

  it('should call reorderBlocks', async () => {
    const dto = { orderedIds: [502, 501] };
    service.reorderBlocks.mockResolvedValueOnce({ success: true });
    const result = await controller.reorderBlocks(100, dto);
    expect(service.reorderBlocks).toHaveBeenCalledWith(100, dto.orderedIds);
    expect(result).toEqual({ success: true });
  });

  it('should call updateBlock', async () => {
    const dto = { textContent: 'Updated' };
    service.updateBlock.mockResolvedValueOnce({ id: 501, ...dto });
    const result = await controller.updateBlock(100, 501, dto);
    expect(service.updateBlock).toHaveBeenCalledWith(100, 501, dto);
    expect(result).toEqual({ id: 501, ...dto });
  });

  it('should call deleteBlock', async () => {
    service.deleteBlock.mockResolvedValueOnce({ success: true });
    const result = await controller.deleteBlock(100, 501);
    expect(service.deleteBlock).toHaveBeenCalledWith(100, 501);
    expect(result).toEqual({ success: true });
  });

  it('should call updateProgress', async () => {
    const dto = { lastWatchedSecond: 120 };
    service.updateWatchProgress.mockResolvedValueOnce({ id: 1, ...dto });
    const result = await controller.updateProgress(1, 100, dto);
    expect(service.updateWatchProgress).toHaveBeenCalledWith(1, 100, 120);
    expect(result).toEqual({ id: 1, ...dto });
  });

  it('should call markAsCompleted', async () => {
    service.markAsCompleted.mockResolvedValueOnce({ id: 1, isCompleted: true });
    const result = await controller.markAsCompleted(1, 100);
    expect(service.markAsCompleted).toHaveBeenCalledWith(1, 100);
    expect(result.isCompleted).toBe(true);
  });

  it('should call getCourseProgress', async () => {
    service.calculateCoursePercentage.mockResolvedValueOnce({ percentage: 50 });
    const result = await controller.getCourseProgress(1, 1);
    expect(service.calculateCoursePercentage).toHaveBeenCalledWith(1, 1);
    expect(result).toEqual({ percentage: 50 });
  });

  it('should call getUserCourseProgress', async () => {
    service.getUserCourseProgress.mockResolvedValueOnce([]);
    const result = await controller.getUserCourseProgress(1, 1);
    expect(service.getUserCourseProgress).toHaveBeenCalledWith(1, 1);
    expect(result).toEqual([]);
  });
});
