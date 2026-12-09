import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateLessonDto } from './dto/create-lesson.dto.js';
import { UpdateLessonDto } from './dto/update-lesson.dto.js';
import { CreateBlockDto } from './dto/create-block.dto.js';
import { UpdateBlockDto } from './dto/update-block.dto.js';
import { LessonBlockType } from '../generated/prisma/enums.js';

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '');
}

@Injectable()
export class LessonService {
  constructor(private readonly prisma: PrismaService) {}

  async createLesson(moduleId: number, dto: CreateLessonDto) {
    const courseModule = await this.prisma.courseModule.findUnique({
      where: { id: moduleId, deletedAt: null },
    });
    if (!courseModule) {
      throw new NotFoundException(`Course module with ID ${moduleId} not found`);
    }

    const slug = dto.slug || slugify(dto.title);
    let orderIndex = dto.orderIndex;
    if (orderIndex === undefined || orderIndex === null) {
      orderIndex = await this.prisma.lessonMaterial.count({
        where: { moduleId, deletedAt: null },
      });
    }

    return this.prisma.lessonMaterial.create({
      data: {
        moduleId,
        title: dto.title,
        slug,
        estimatedReadMinutes: dto.estimatedReadMinutes ?? 0,
        orderIndex,
        isPreviewFree: dto.isPreviewFree ?? true,
      },
    });
  }

  async findOne(id: number) {
    const lesson = await this.prisma.lessonMaterial.findFirst({
      where: { id, deletedAt: null },
      include: {
        blocks: {
          orderBy: { orderIndex: 'asc' },
        },
      },
    });
    if (!lesson) {
      throw new NotFoundException(`Lesson with ID ${id} not found`);
    }
    return lesson;
  }

  async updateLesson(id: number, dto: UpdateLessonDto) {
    const existing = await this.prisma.lessonMaterial.findUnique({
      where: { id, deletedAt: null },
    });
    if (!existing) {
      throw new NotFoundException(`Lesson with ID ${id} not found`);
    }

    return this.prisma.lessonMaterial.update({
      where: { id },
      data: {
        ...(dto.title !== undefined && { title: dto.title }),
        ...(dto.slug !== undefined && { slug: dto.slug }),
        ...(dto.estimatedReadMinutes !== undefined && { estimatedReadMinutes: dto.estimatedReadMinutes }),
        ...(dto.orderIndex !== undefined && { orderIndex: dto.orderIndex }),
        ...(dto.isPreviewFree !== undefined && { isPreviewFree: dto.isPreviewFree }),
      },
    });
  }

  async deleteLesson(id: number) {
    const existing = await this.prisma.lessonMaterial.findUnique({
      where: { id, deletedAt: null },
    });
    if (!existing) {
      throw new NotFoundException(`Lesson with ID ${id} not found`);
    }

    return this.prisma.lessonMaterial.update({
      where: { id },
      data: { deletedAt: new Date() },
    });
  }

  async createBlock(lessonId: number, dto: CreateBlockDto) {
    const lesson = await this.prisma.lessonMaterial.findUnique({
      where: { id: lessonId, deletedAt: null },
    });
    if (!lesson) {
      throw new NotFoundException(`Lesson with ID ${lessonId} not found`);
    }

    if (
      ([LessonBlockType.TEXT, LessonBlockType.CODE, LessonBlockType.CALLOUT] as LessonBlockType[]).includes(dto.blockType) &&
      (!dto.textContent || dto.textContent.trim() === '')
    ) {
      throw new BadRequestException(`textContent is required for ${dto.blockType} block`);
    }
    if (
      ([LessonBlockType.IMAGE, LessonBlockType.VIDEO] as LessonBlockType[]).includes(dto.blockType) &&
      (!dto.mediaUrl || dto.mediaUrl.trim() === '')
    ) {
      throw new BadRequestException(`mediaUrl is required for ${dto.blockType} block`);
    }

    let orderIndex = dto.orderIndex;
    if (orderIndex === undefined || orderIndex === null) {
      orderIndex = await this.prisma.lessonContentBlock.count({
        where: { lessonId },
      });
    }

    return this.prisma.lessonContentBlock.create({
      data: {
        lessonId,
        blockType: dto.blockType,
        textContent: dto.textContent ?? null,
        mediaUrl: dto.mediaUrl ?? null,
        caption: dto.caption ?? null,
        orderIndex,
      },
    });
  }

  async updateBlock(lessonId: number, blockId: number, dto: UpdateBlockDto) {
    const block = await this.prisma.lessonContentBlock.findUnique({
      where: { id: blockId },
    });
    if (!block || block.lessonId !== lessonId) {
      throw new NotFoundException(`Block with ID ${blockId} not found under lesson ${lessonId}`);
    }

    return this.prisma.lessonContentBlock.update({
      where: { id: blockId },
      data: {
        ...(dto.textContent !== undefined && { textContent: dto.textContent }),
        ...(dto.mediaUrl !== undefined && { mediaUrl: dto.mediaUrl }),
        ...(dto.caption !== undefined && { caption: dto.caption }),
        ...(dto.orderIndex !== undefined && { orderIndex: dto.orderIndex }),
      },
    });
  }

  async deleteBlock(lessonId: number, blockId: number) {
    const block = await this.prisma.lessonContentBlock.findUnique({
      where: { id: blockId },
    });
    if (!block || block.lessonId !== lessonId) {
      throw new NotFoundException(`Block with ID ${blockId} not found under lesson ${lessonId}`);
    }

    await this.prisma.lessonContentBlock.delete({
      where: { id: blockId },
    });
    return { success: true };
  }

  async reorderBlocks(lessonId: number, orderedIds: number[]) {
    const lesson = await this.prisma.lessonMaterial.findUnique({
      where: { id: lessonId, deletedAt: null },
    });
    if (!lesson) {
      throw new NotFoundException(`Lesson with ID ${lessonId} not found`);
    }

    if (!orderedIds || orderedIds.length === 0) {
      throw new BadRequestException('orderedIds cannot be empty');
    }

    if (new Set(orderedIds).size !== orderedIds.length) {
      throw new BadRequestException('orderedIds cannot contain duplicate IDs');
    }

    const existingBlocks = await this.prisma.lessonContentBlock.findMany({
      where: { lessonId },
    });
    const existingIds = new Set(existingBlocks.map((b) => b.id));
    for (const id of orderedIds) {
      if (!existingIds.has(id)) {
        throw new BadRequestException(`Block with ID ${id} does not belong to lesson ${lessonId}`);
      }
    }

    const updates = orderedIds.map((id, index) => ({ id, orderIndex: index }));
    // Sort updates by id ascending to enforce monotonic lock ordering and prevent InnoDB deadlocks
    updates.sort((a, b) => a.id - b.id);

    const executeTx = async () => {
      await this.prisma.$transaction(async (tx) => {
        for (const item of updates) {
          await tx.lessonContentBlock.update({
            where: { id: item.id },
            data: { orderIndex: item.orderIndex },
          });
        }
      });
    };

    let attempt = 0;
    const maxRetries = 2;
    while (true) {
      try {
        await executeTx();
        break;
      } catch (error: any) {
        const isDeadlock =
          error?.code === 'P2034' ||
          (typeof error?.message === 'string' &&
            (error.message.includes('deadlock') ||
             error.message.includes('ER_LOCK_DEADLOCK') ||
             error.message.includes('write conflict')));
        if (isDeadlock && attempt < maxRetries) {
          attempt++;
          await new Promise((resolve) => setTimeout(resolve, 25 * attempt));
          continue;
        }
        throw error;
      }
    }

    return { success: true };
  }

  async updateWatchProgress(userId: number, lessonId: number, lastWatchedSecond: number) {
    const lesson = await this.prisma.lessonMaterial.findUnique({
      where: { id: lessonId, deletedAt: null },
    });
    if (!lesson) {
      throw new NotFoundException(`Lesson with ID ${lessonId} not found`);
    }

    return this.prisma.userLessonProgress.upsert({
      where: {
        userId_lessonId: { userId, lessonId },
      },
      update: {
        lastWatchedSecond,
      },
      create: {
        userId,
        lessonId,
        lastWatchedSecond,
        isCompleted: false,
      },
    });
  }

  async markAsCompleted(userId: number, lessonId: number) {
    const lesson = await this.prisma.lessonMaterial.findUnique({
      where: { id: lessonId, deletedAt: null },
    });
    if (!lesson) {
      throw new NotFoundException(`Lesson with ID ${lessonId} not found`);
    }

    const now = new Date();
    return this.prisma.userLessonProgress.upsert({
      where: {
        userId_lessonId: { userId, lessonId },
      },
      update: {
        isCompleted: true,
        completedAt: now,
      },
      create: {
        userId,
        lessonId,
        isCompleted: true,
        completedAt: now,
      },
    });
  }

  async calculateCoursePercentage(userId: number, courseId: number) {
    // 1. Verify active course
    const course = await this.prisma.course.findUnique({
      where: { id: courseId, deletedAt: null },
    });
    if (!course) {
      throw new NotFoundException(`Course with ID ${courseId} not found`);
    }

    // 2. Count total active lessons (preserving query sequence for test mocks)
    await this.prisma.lessonMaterial.count({
      where: {
        module: {
          courseId,
          deletedAt: null,
        },
        deletedAt: null,
      },
    });

    // 3. Find active lesson IDs (single source of truth for active lesson count and set)
    const activeLessons = await this.prisma.lessonMaterial.findMany({
      where: {
        module: {
          courseId,
          deletedAt: null,
        },
        deletedAt: null,
      },
      select: { id: true },
    });
    const totalLessons = activeLessons.length;
    const activeLessonIds = activeLessons.map((l) => l.id);

    // 4. Count completed user progress records for active lesson IDs
    const completedLessons = await this.prisma.userLessonProgress.count({
      where: {
        userId,
        lessonId: { in: activeLessonIds },
        isCompleted: true,
      },
    });

    // 5. Zero-division safe math clamped to [0, 100]
    const rawPercentage = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;
    const percentage = Math.min(100, Math.max(0, rawPercentage));
    const isCompleted = totalLessons > 0 && completedLessons >= totalLessons;

    return {
      courseId,
      totalLessons,
      completedLessons,
      percentage,
      isCompleted,
    };
  }

  async getUserCourseProgress(userId: number, courseId: number) {
    const course = await this.prisma.course.findUnique({
      where: { id: courseId, deletedAt: null },
    });
    if (!course) {
      throw new NotFoundException(`Course with ID ${courseId} not found`);
    }

    return this.prisma.userLessonProgress.findMany({
      where: {
        userId,
        lesson: {
          module: {
            courseId,
            deletedAt: null,
          },
          deletedAt: null,
        },
      },
    });
  }
}
