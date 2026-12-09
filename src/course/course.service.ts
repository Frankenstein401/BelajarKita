import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateCourseDto } from './dto/create-course.dto.js';
import { UpdateCourseDto } from './dto/update-course.dto.js';
import { QueryCourseDto } from './dto/query-course.dto.js';
import { CreateModuleDto } from './dto/create-module.dto.js';
import { UpdateModuleDto } from './dto/update-module.dto.js';
import { ReorderModulesDto } from './dto/reorder-modules.dto.js';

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

function isSlugConstraintError(error: any): boolean {
  if (error?.code !== 'P2002') return false;
  const target = error?.meta?.target;
  if (Array.isArray(target) && target.includes('slug')) return true;
  if (typeof target === 'string' && target.includes('slug')) return true;
  if (
    typeof error?.message === 'string' &&
    (error.message.includes('slug') || error.message.includes('courses_slug_key'))
  ) {
    return true;
  }
  return !target;
}

@Injectable()
export class CourseService {
  constructor(private readonly prisma: PrismaService) {}

  async createCourse(dto: CreateCourseDto) {
    if (dto.slug) {
      const existing = await this.prisma.course.findUnique({
        where: { slug: dto.slug },
      });
      if (existing) {
        throw new ConflictException('Slug kursus sudah digunakan');
      }
      try {
        return await this.prisma.course.create({
          data: {
            title: dto.title,
            slug: dto.slug,
            description: dto.description,
            category: dto.category,
            level: dto.level,
            isFree: dto.isFree ?? true,
            thumbnailUrl: dto.thumbnailUrl ?? null,
          },
        });
      } catch (error: any) {
        if (isSlugConstraintError(error)) {
          throw new ConflictException('Slug kursus sudah digunakan');
        }
        throw error;
      }
    }

    const baseSlug = slugify(dto.title) || 'course';
    let candidateSlug = baseSlug;
    let suffix = 0;

    const existing = await this.prisma.course.findUnique({
      where: { slug: candidateSlug },
    });
    if (existing) {
      suffix = 1;
      candidateSlug = `${baseSlug}-${suffix}`;
      while (await this.prisma.course.findUnique({ where: { slug: candidateSlug } })) {
        suffix++;
        candidateSlug = `${baseSlug}-${suffix}`;
      }
    }

    const maxAttempts = 10;
    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      try {
        return await this.prisma.course.create({
          data: {
            title: dto.title,
            slug: candidateSlug,
            description: dto.description,
            category: dto.category,
            level: dto.level,
            isFree: dto.isFree ?? true,
            thumbnailUrl: dto.thumbnailUrl ?? null,
          },
        });
      } catch (error: any) {
        if (isSlugConstraintError(error)) {
          suffix++;
          candidateSlug = `${baseSlug}-${suffix}`;
          continue;
        }
        throw error;
      }
    }

    throw new ConflictException('Gagal membuat kursus dengan slug unik');
  }

  async findAll(query?: QueryCourseDto) {
    const page = query?.page && query.page > 0 ? query.page : 1;
    const limit = query?.limit && query.limit > 0 ? query.limit : 10;
    const skip = (page - 1) * limit;

    const where: any = {
      deletedAt: null,
    };

    if (query?.category) {
      where.category = query.category;
    }

    if (query?.level) {
      where.level = query.level;
    }

    if (query?.isFree !== undefined) {
      where.isFree = query.isFree;
    }

    if (query?.search) {
      where.OR = [
        { title: { contains: query.search, mode: 'insensitive' } },
        { description: { contains: query.search, mode: 'insensitive' } },
      ];
    }

    const [items, total] = await Promise.all([
      this.prisma.course.findMany({
        where,
        skip,
        take: limit,
        orderBy: {
          createdAt: 'desc',
        },
      }),
      this.prisma.course.count({ where }),
    ]);

    return {
      data: items,
      items,
      total,
      page,
      limit,
    };
  }

  async findOneById(id: number) {
    const course = await this.prisma.course.findUnique({
      where: { id },
      include: {
        modules: {
          where: { deletedAt: null },
          orderBy: { orderIndex: 'asc' },
          include: {
            lessons: {
              where: { deletedAt: null },
              orderBy: { orderIndex: 'asc' },
            },
          },
        },
      },
    });

    if (!course || course.deletedAt) {
      throw new NotFoundException(`Kursus dengan ID ${id} tidak ditemukan`);
    }

    return course;
  }

  async findOneBySlug(slug: string) {
    const course = await this.prisma.course.findFirst({
      where: {
        slug,
        deletedAt: null,
      },
      include: {
        modules: {
          where: { deletedAt: null },
          orderBy: { orderIndex: 'asc' },
          include: {
            lessons: {
              where: { deletedAt: null },
              orderBy: { orderIndex: 'asc' },
            },
          },
        },
      },
    });

    if (!course) {
      throw new NotFoundException(`Kursus dengan slug "${slug}" tidak ditemukan`);
    }

    return course;
  }

  async updateCourse(id: number, dto: UpdateCourseDto) {
    const existing = await this.prisma.course.findUnique({
      where: { id },
    });

    if (!existing || existing.deletedAt) {
      throw new NotFoundException(`Kursus dengan ID ${id} tidak ditemukan`);
    }

    if (dto.slug && dto.slug !== existing.slug) {
      const conflict = await this.prisma.course.findUnique({
        where: { slug: dto.slug },
      });
      if (conflict && conflict.id !== id) {
        throw new ConflictException('Slug kursus sudah digunakan');
      }
    }

    return this.prisma.course.update({
      where: { id },
      data: {
        ...(dto.title !== undefined && { title: dto.title }),
        ...(dto.slug !== undefined && { slug: dto.slug }),
        ...(dto.description !== undefined && { description: dto.description }),
        ...(dto.category !== undefined && { category: dto.category }),
        ...(dto.level !== undefined && { level: dto.level }),
        ...(dto.isFree !== undefined && { isFree: dto.isFree }),
        ...(dto.thumbnailUrl !== undefined && { thumbnailUrl: dto.thumbnailUrl }),
      },
    });
  }

  async deleteCourse(id: number) {
    const existing = await this.prisma.course.findUnique({
      where: { id },
    });

    if (!existing || existing.deletedAt) {
      throw new NotFoundException(`Kursus dengan ID ${id} tidak ditemukan`);
    }

    return this.prisma.course.update({
      where: { id },
      data: {
        deletedAt: new Date(),
      },
    });
  }

  // =========================================================================
  // COURSE MODULE MANAGEMENT
  // =========================================================================

  async createModule(courseId: number, dto: CreateModuleDto) {
    const course = await this.prisma.course.findUnique({
      where: { id: courseId },
    });

    if (!course || course.deletedAt) {
      throw new NotFoundException(`Kursus dengan ID ${courseId} tidak ditemukan`);
    }

    let orderIndex = dto.orderIndex;
    if (orderIndex === undefined || orderIndex === null) {
      const count = await this.prisma.courseModule.count({
        where: { courseId, deletedAt: null },
      });
      orderIndex = count;
    }

    return this.prisma.courseModule.create({
      data: {
        courseId,
        title: dto.title,
        orderIndex,
      },
    });
  }

  async getModules(courseId: number) {
    const course = await this.prisma.course.findUnique({
      where: { id: courseId },
    });

    if (!course || course.deletedAt) {
      throw new NotFoundException(`Kursus dengan ID ${courseId} tidak ditemukan`);
    }

    return this.prisma.courseModule.findMany({
      where: {
        courseId,
        deletedAt: null,
      },
      orderBy: {
        orderIndex: 'asc',
      },
    });
  }

  async updateModule(courseId: number, moduleId: number, dto: UpdateModuleDto) {
    const mod = await this.prisma.courseModule.findUnique({
      where: { id: moduleId },
    });

    if (!mod || mod.deletedAt || mod.courseId !== courseId) {
      throw new NotFoundException(`Modul dengan ID ${moduleId} tidak ditemukan pada kursus ini`);
    }

    return this.prisma.courseModule.update({
      where: { id: moduleId },
      data: {
        ...(dto.title !== undefined && { title: dto.title }),
        ...(dto.orderIndex !== undefined && { orderIndex: dto.orderIndex }),
      },
    });
  }

  async deleteModule(courseId: number, moduleId: number) {
    const mod = await this.prisma.courseModule.findUnique({
      where: { id: moduleId },
    });

    if (!mod || mod.deletedAt || mod.courseId !== courseId) {
      throw new NotFoundException(`Modul dengan ID ${moduleId} tidak ditemukan pada kursus ini`);
    }

    return this.prisma.courseModule.update({
      where: { id: moduleId },
      data: {
        deletedAt: new Date(),
      },
    });
  }

  async reorderModules(courseId: number, dto: ReorderModulesDto) {
    const course = await this.prisma.course.findUnique({
      where: { id: courseId },
    });

    if (!course || course.deletedAt) {
      throw new NotFoundException(`Kursus dengan ID ${courseId} tidak ditemukan`);
    }

    if (!dto.orderedIds || dto.orderedIds.length === 0) {
      throw new BadRequestException('orderedIds tidak boleh kosong');
    }

    if (new Set(dto.orderedIds).size !== dto.orderedIds.length) {
      throw new BadRequestException('orderedIds tidak boleh mengandung ID duplikat');
    }

    const activeModules = await this.prisma.courseModule.findMany({
      where: { courseId, deletedAt: null },
    });

    const activeModuleIds = new Set(activeModules.map((m) => m.id));
    for (const id of dto.orderedIds) {
      if (!activeModuleIds.has(id)) {
        throw new BadRequestException('Terdapat modul yang tidak valid atau bukan milik kursus ini');
      }
    }

    const updates = dto.orderedIds.map((id, index) => ({ id, orderIndex: index }));
    // Sort updates by id ascending to enforce monotonic lock ordering and prevent InnoDB deadlocks
    updates.sort((a, b) => a.id - b.id);

    const executeTx = async () => {
      await this.prisma.$transaction(async (tx) => {
        for (const item of updates) {
          await tx.courseModule.update({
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
}
