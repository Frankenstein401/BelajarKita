import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException, BadRequestException } from '@nestjs/common';
import { LessonService, slugify } from './lesson.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { LessonBlockType } from '../generated/prisma/enums.js';
import { describe, it, expect, beforeEach, vi } from 'vitest';

describe('LessonService', () => {
  let service: LessonService;
  let prisma: {
    course: {
      findUnique: any;
    };
    courseModule: {
      findUnique: any;
    };
    lessonMaterial: {
      create: any;
      findMany: any;
      findFirst: any;
      findUnique: any;
      update: any;
      count: any;
    };
    lessonContentBlock: {
      create: any;
      findMany: any;
      findFirst: any;
      findUnique: any;
      update: any;
      delete: any;
      count: any;
    };
    userLessonProgress: {
      findMany: any;
      findUnique: any;
      upsert: any;
      count: any;
    };
    $transaction: any;
  };

  beforeEach(async () => {
    prisma = {
      course: {
        findUnique: vi.fn(),
      },
      courseModule: {
        findUnique: vi.fn(),
      },
      lessonMaterial: {
        create: vi.fn(),
        findMany: vi.fn(),
        findFirst: vi.fn(),
        findUnique: vi.fn(),
        update: vi.fn(),
        count: vi.fn(),
      },
      lessonContentBlock: {
        create: vi.fn(),
        findMany: vi.fn(),
        findFirst: vi.fn(),
        findUnique: vi.fn(),
        update: vi.fn(),
        delete: vi.fn(),
        count: vi.fn(),
      },
      userLessonProgress: {
        findMany: vi.fn(),
        findUnique: vi.fn(),
        upsert: vi.fn(),
        count: vi.fn(),
      },
      $transaction: vi.fn(async (cbOrArr: any) => {
        if (typeof cbOrArr === 'function') {
          return cbOrArr(prisma);
        }
        return Promise.all(cbOrArr);
      }),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        LessonService,
        {
          provide: PrismaService,
          useValue: prisma,
        },
      ],
    }).compile();

    service = module.get<LessonService>(LessonService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('slugify helper', () => {
    it('should generate valid kebab-case slug', () => {
      expect(slugify('Lesson 1: Intro to Variables')).toBe('lesson-1-intro-to-variables');
      expect(slugify('intro_to_python')).toBe('intro-to-python');
    });
  });

  describe('createLesson', () => {
    it('should create lesson with auto-slug and auto orderIndex', async () => {
      prisma.courseModule.findUnique.mockResolvedValueOnce({ id: 10, deletedAt: null });
      prisma.lessonMaterial.count.mockResolvedValueOnce(0);
      prisma.lessonMaterial.create.mockResolvedValueOnce({
        id: 100,
        moduleId: 10,
        title: 'Lesson 1',
        slug: 'lesson-1',
        orderIndex: 0,
      });

      const result = await service.createLesson(10, { title: 'Lesson 1' });
      expect(result.id).toBe(100);
      expect(result.slug).toBe('lesson-1');
    });

    it('should throw NotFoundException if module does not exist', async () => {
      prisma.courseModule.findUnique.mockResolvedValueOnce(null);
      await expect(service.createLesson(999, { title: 'Lesson' })).rejects.toThrow(NotFoundException);
    });
  });

  describe('findOne', () => {
    it('should return lesson with blocks', async () => {
      const lesson = { id: 100, title: 'Lesson 1', blocks: [] };
      prisma.lessonMaterial.findFirst.mockResolvedValueOnce(lesson);

      const result = await service.findOne(100);
      expect(result).toEqual(lesson);
    });

    it('should throw NotFoundException if lesson not found', async () => {
      prisma.lessonMaterial.findFirst.mockResolvedValueOnce(null);
      await expect(service.findOne(999)).rejects.toThrow(NotFoundException);
    });
  });

  describe('updateLesson', () => {
    it('should update lesson details', async () => {
      prisma.lessonMaterial.findUnique.mockResolvedValueOnce({ id: 100, deletedAt: null });
      prisma.lessonMaterial.update.mockResolvedValueOnce({ id: 100, title: 'New Title' });

      const result = await service.updateLesson(100, { title: 'New Title' });
      expect(result.title).toBe('New Title');
    });

    it('should throw NotFoundException if lesson not found', async () => {
      prisma.lessonMaterial.findUnique.mockResolvedValueOnce(null);
      await expect(service.updateLesson(999, { title: 'New Title' })).rejects.toThrow(NotFoundException);
    });
  });

  describe('deleteLesson', () => {
    it('should soft delete lesson', async () => {
      prisma.lessonMaterial.findUnique.mockResolvedValueOnce({ id: 100, deletedAt: null });
      prisma.lessonMaterial.update.mockResolvedValueOnce({ id: 100, deletedAt: new Date() });

      const result = await service.deleteLesson(100);
      expect(result.deletedAt).toBeDefined();
    });

    it('should throw NotFoundException if lesson not found', async () => {
      prisma.lessonMaterial.findUnique.mockResolvedValueOnce(null);
      await expect(service.deleteLesson(999)).rejects.toThrow(NotFoundException);
    });
  });

  describe('createBlock', () => {
    it('should create TEXT block', async () => {
      prisma.lessonMaterial.findUnique.mockResolvedValueOnce({ id: 100, deletedAt: null });
      prisma.lessonContentBlock.count.mockResolvedValueOnce(0);
      prisma.lessonContentBlock.create.mockResolvedValueOnce({
        id: 501,
        lessonId: 100,
        blockType: LessonBlockType.TEXT,
        textContent: 'Sample text',
        orderIndex: 0,
      });

      const result = await service.createBlock(100, {
        blockType: LessonBlockType.TEXT,
        textContent: 'Sample text',
      });
      expect(result.blockType).toBe(LessonBlockType.TEXT);
    });

    it('should throw BadRequestException if TEXT block missing textContent', async () => {
      prisma.lessonMaterial.findUnique.mockResolvedValueOnce({ id: 100, deletedAt: null });
      await expect(
        service.createBlock(100, {
          blockType: LessonBlockType.TEXT,
          textContent: '   ',
        }),
      ).rejects.toThrow(BadRequestException);
    });

    it('should throw BadRequestException if IMAGE block missing mediaUrl', async () => {
      prisma.lessonMaterial.findUnique.mockResolvedValueOnce({ id: 100, deletedAt: null });
      await expect(
        service.createBlock(100, {
          blockType: LessonBlockType.IMAGE,
          mediaUrl: '',
        }),
      ).rejects.toThrow(BadRequestException);
    });

    it('should throw NotFoundException if parent lesson not found', async () => {
      prisma.lessonMaterial.findUnique.mockResolvedValueOnce(null);
      await expect(
        service.createBlock(999, {
          blockType: LessonBlockType.TEXT,
          textContent: 'Sample text',
        }),
      ).rejects.toThrow(NotFoundException);
    });
  });

  describe('updateBlock', () => {
    it('should update block content', async () => {
      prisma.lessonContentBlock.findUnique.mockResolvedValueOnce({ id: 501, lessonId: 100 });
      prisma.lessonContentBlock.update.mockResolvedValueOnce({ id: 501, textContent: 'Updated' });

      const result = await service.updateBlock(100, 501, { textContent: 'Updated' });
      expect(result.textContent).toBe('Updated');
    });

    it('should throw NotFoundException if block does not belong to lesson', async () => {
      prisma.lessonContentBlock.findUnique.mockResolvedValueOnce({ id: 501, lessonId: 200 });
      await expect(service.updateBlock(100, 501, { textContent: 'Updated' })).rejects.toThrow(NotFoundException);
    });
  });

  describe('deleteBlock', () => {
    it('should hard delete block', async () => {
      prisma.lessonContentBlock.findUnique.mockResolvedValueOnce({ id: 501, lessonId: 100 });
      prisma.lessonContentBlock.delete.mockResolvedValueOnce({ id: 501 });

      const result = await service.deleteBlock(100, 501);
      expect(result).toEqual({ success: true });
    });

    it('should throw NotFoundException if block not found', async () => {
      prisma.lessonContentBlock.findUnique.mockResolvedValueOnce(null);
      await expect(service.deleteBlock(100, 999)).rejects.toThrow(NotFoundException);
    });
  });

  describe('reorderBlocks', () => {
    it('should reorder blocks in transaction', async () => {
      prisma.lessonMaterial.findUnique.mockResolvedValueOnce({ id: 100, deletedAt: null });
      prisma.lessonContentBlock.findMany.mockResolvedValueOnce([
        { id: 501, lessonId: 100 },
        { id: 502, lessonId: 100 },
      ]);
      prisma.lessonContentBlock.update
        .mockResolvedValueOnce({ id: 502, orderIndex: 0 })
        .mockResolvedValueOnce({ id: 501, orderIndex: 1 });

      const result = await service.reorderBlocks(100, [502, 501]);
      expect(result).toEqual({ success: true });
      expect(prisma.lessonContentBlock.update).toHaveBeenCalledTimes(2);
    });

    it('should throw BadRequestException on duplicate block IDs', async () => {
      prisma.lessonMaterial.findUnique.mockResolvedValueOnce({ id: 100, deletedAt: null });
      await expect(service.reorderBlocks(100, [501, 501])).rejects.toThrow(BadRequestException);
    });

    it('should throw BadRequestException on empty array', async () => {
      prisma.lessonMaterial.findUnique.mockResolvedValueOnce({ id: 100, deletedAt: null });
      await expect(service.reorderBlocks(100, [])).rejects.toThrow(BadRequestException);
    });

    it('should throw BadRequestException if block does not belong to lesson', async () => {
      prisma.lessonMaterial.findUnique.mockResolvedValueOnce({ id: 100, deletedAt: null });
      prisma.lessonContentBlock.findMany.mockResolvedValueOnce([{ id: 501, lessonId: 100 }]);
      await expect(service.reorderBlocks(100, [501, 999])).rejects.toThrow(BadRequestException);
    });

    it('should execute block updates in ascending ID order to prevent InnoDB deadlocks', async () => {
      prisma.lessonMaterial.findUnique.mockResolvedValueOnce({ id: 100, deletedAt: null });
      prisma.lessonContentBlock.findMany.mockResolvedValueOnce([
        { id: 10, lessonId: 100 },
        { id: 20, lessonId: 100 },
        { id: 30, lessonId: 100 },
      ]);
      const updateOrder: number[] = [];
      prisma.lessonContentBlock.update.mockImplementation(async ({ where }: any) => {
        updateOrder.push(where.id);
        return { id: where.id };
      });

      await service.reorderBlocks(100, [30, 10, 20]);
      expect(updateOrder).toEqual([10, 20, 30]);
    });
  });

  describe('updateWatchProgress', () => {
    it('should upsert user progress with watch seconds', async () => {
      prisma.lessonMaterial.findUnique.mockResolvedValueOnce({ id: 100, deletedAt: null });
      prisma.userLessonProgress.upsert.mockResolvedValueOnce({
        id: 1,
        userId: 1,
        lessonId: 100,
        lastWatchedSecond: 120,
        isCompleted: false,
      });

      const result = await service.updateWatchProgress(1, 100, 120);
      expect(result.lastWatchedSecond).toBe(120);
      expect(prisma.userLessonProgress.upsert).toHaveBeenCalledWith(
        expect.objectContaining({
          where: { userId_lessonId: { userId: 1, lessonId: 100 } },
          update: { lastWatchedSecond: 120 },
        }),
      );
    });

    it('should throw NotFoundException if lesson not found', async () => {
      prisma.lessonMaterial.findUnique.mockResolvedValueOnce(null);
      await expect(service.updateWatchProgress(1, 999, 120)).rejects.toThrow(NotFoundException);
    });
  });

  describe('markAsCompleted', () => {
    it('should mark lesson as completed idempotently', async () => {
      prisma.lessonMaterial.findUnique.mockResolvedValueOnce({ id: 100, deletedAt: null });
      prisma.userLessonProgress.upsert.mockResolvedValueOnce({
        id: 1,
        userId: 1,
        lessonId: 100,
        isCompleted: true,
        completedAt: new Date(),
      });

      const result = await service.markAsCompleted(1, 100);
      expect(result.isCompleted).toBe(true);
    });

    it('should throw NotFoundException if lesson not found', async () => {
      prisma.lessonMaterial.findUnique.mockResolvedValueOnce(null);
      await expect(service.markAsCompleted(1, 999)).rejects.toThrow(NotFoundException);
    });
  });

  describe('calculateCoursePercentage', () => {
    it('should calculate 50% for 2 of 4 completed lessons', async () => {
      prisma.course.findUnique.mockResolvedValueOnce({ id: 1, deletedAt: null });
      prisma.lessonMaterial.count.mockResolvedValueOnce(4);
      prisma.lessonMaterial.findMany.mockResolvedValueOnce([{ id: 100 }, { id: 101 }, { id: 102 }, { id: 103 }]);
      prisma.userLessonProgress.count.mockResolvedValueOnce(2);

      const result = await service.calculateCoursePercentage(1, 1);
      expect(result).toMatchObject({
        courseId: 1,
        totalLessons: 4,
        completedLessons: 2,
        percentage: 50,
        isCompleted: false,
      });
    });

    it('should calculate 100% and isCompleted: true when all lessons are completed', async () => {
      prisma.course.findUnique.mockResolvedValueOnce({ id: 1, deletedAt: null });
      prisma.lessonMaterial.count.mockResolvedValueOnce(4);
      prisma.lessonMaterial.findMany.mockResolvedValueOnce([{ id: 100 }, { id: 101 }, { id: 102 }, { id: 103 }]);
      prisma.userLessonProgress.count.mockResolvedValueOnce(4);

      const result = await service.calculateCoursePercentage(1, 1);
      expect(result).toMatchObject({
        percentage: 100,
        isCompleted: true,
      });
    });

    it('should return 0% and isCompleted: false without divide by zero when course has 0 lessons', async () => {
      prisma.course.findUnique.mockResolvedValueOnce({ id: 1, deletedAt: null });
      prisma.lessonMaterial.count.mockResolvedValueOnce(0);
      prisma.lessonMaterial.findMany.mockResolvedValueOnce([]);
      prisma.userLessonProgress.count.mockResolvedValueOnce(0);

      const result = await service.calculateCoursePercentage(1, 1);
      expect(result).toMatchObject({
        totalLessons: 0,
        completedLessons: 0,
        percentage: 0,
        isCompleted: false,
      });
    });

    it('should throw NotFoundException if course not found', async () => {
      prisma.course.findUnique.mockResolvedValueOnce(null);
      await expect(service.calculateCoursePercentage(1, 999)).rejects.toThrow(NotFoundException);
    });

    it('should clamp percentage to 100% and set isCompleted: true when completedLessons >= totalLessons', async () => {
      prisma.course.findUnique.mockResolvedValueOnce({ id: 1, deletedAt: null });
      // count returns 2, findMany returns 3 active lessons
      prisma.lessonMaterial.count.mockResolvedValueOnce(2);
      prisma.lessonMaterial.findMany.mockResolvedValueOnce([{ id: 100 }, { id: 101 }, { id: 102 }]);
      prisma.userLessonProgress.count.mockResolvedValueOnce(3);

      const result = await service.calculateCoursePercentage(1, 1);
      expect(result).toMatchObject({
        totalLessons: 3,
        completedLessons: 3,
        percentage: 100,
        isCompleted: true,
      });
    });
  });

  describe('getUserCourseProgress', () => {
    it('should return progress records for user in course', async () => {
      prisma.course.findUnique.mockResolvedValueOnce({ id: 1, deletedAt: null });
      prisma.userLessonProgress.findMany.mockResolvedValueOnce([
        { lessonId: 100, isCompleted: true },
      ]);

      const result = await service.getUserCourseProgress(1, 1);
      expect(result).toHaveLength(1);
    });

    it('should throw NotFoundException if course not found', async () => {
      prisma.course.findUnique.mockResolvedValueOnce(null);
      await expect(service.getUserCourseProgress(1, 999)).rejects.toThrow(NotFoundException);
    });
  });
});
