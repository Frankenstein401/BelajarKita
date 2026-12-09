import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException, ConflictException, BadRequestException } from '@nestjs/common';
import { CourseService, slugify } from './course.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { describe, it, expect, beforeEach, vi } from 'vitest';

describe('CourseService', () => {
  let service: CourseService;
  let prisma: {
    course: {
      create: any;
      findMany: any;
      findFirst: any;
      findUnique: any;
      update: any;
      count: any;
    };
    courseModule: {
      create: any;
      findMany: any;
      findFirst: any;
      findUnique: any;
      update: any;
      count: any;
    };
    $transaction: any;
  };

  beforeEach(async () => {
    prisma = {
      course: {
        create: vi.fn(),
        findMany: vi.fn(),
        findFirst: vi.fn(),
        findUnique: vi.fn(),
        update: vi.fn(),
        count: vi.fn(),
      },
      courseModule: {
        create: vi.fn(),
        findMany: vi.fn(),
        findFirst: vi.fn(),
        findUnique: vi.fn(),
        update: vi.fn(),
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
        CourseService,
        {
          provide: PrismaService,
          useValue: prisma,
        },
      ],
    }).compile();

    service = module.get<CourseService>(CourseService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('slugify helper', () => {
    it('should generate clean kebab-case slugs', () => {
      expect(slugify('Pemrograman Go Modern!')).toBe('pemrograman-go-modern');
      expect(slugify('  Belajar NestJS 2026   ')).toBe('belajar-nestjs-2026');
      expect(slugify('Struktur & Data')).toBe('struktur-data');
      expect(slugify('intro_to_python')).toBe('intro-to-python');
      expect(slugify('hello___world')).toBe('hello-world');
    });
  });

  describe('createCourse', () => {
    it('should create course with auto-generated slug', async () => {
      const dto = {
        title: 'Pemrograman Go Modern',
        description: 'Belajar Go dari nol',
        category: 'Backend',
        level: 'INTERMEDIATE',
      };
      prisma.course.findUnique.mockResolvedValueOnce(null);
      prisma.course.create.mockResolvedValueOnce({
        id: 1,
        slug: 'pemrograman-go-modern',
        ...dto,
      });

      const result = await service.createCourse(dto);
      expect(result.slug).toBe('pemrograman-go-modern');
      expect(prisma.course.create).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({
            slug: 'pemrograman-go-modern',
            title: dto.title,
            isFree: true,
          }),
        }),
      );
    });

    it('should resolve slug collision by appending suffix', async () => {
      const dto = {
        title: 'Pemrograman Go',
        description: 'Belajar Go',
        category: 'Backend',
        level: 'BEGINNER',
      };
      // base slug exists, then suffix -1 is free
      prisma.course.findUnique
        .mockResolvedValueOnce({ id: 1, slug: 'pemrograman-go' })
        .mockResolvedValueOnce(null);

      prisma.course.create.mockResolvedValueOnce({
        id: 2,
        slug: 'pemrograman-go-1',
        ...dto,
      });

      const result = await service.createCourse(dto);
      expect(result.slug).toBe('pemrograman-go-1');
    });

    it('should throw ConflictException if custom slug already exists', async () => {
      const dto = {
        title: 'Custom Slug Course',
        slug: 'custom-slug',
        description: 'Desc',
        category: 'General',
        level: 'BEGINNER',
      };
      prisma.course.findUnique.mockResolvedValueOnce({ id: 99, slug: 'custom-slug' });

      await expect(service.createCourse(dto)).rejects.toThrow(ConflictException);
    });

    it('should retry on P2002 slug collision during concurrent create with auto-slug', async () => {
      const dto = {
        title: 'Concurrent Masterclass',
        description: 'Testing concurrency retry',
        category: 'Backend',
        level: 'BEGINNER',
      };
      prisma.course.findUnique.mockResolvedValueOnce(null);
      const p2002Error = new Error('Unique constraint failed on the constraint: courses_slug_key');
      (p2002Error as any).code = 'P2002';
      (p2002Error as any).meta = { target: ['slug'] };

      prisma.course.create
        .mockRejectedValueOnce(p2002Error)
        .mockResolvedValueOnce({
          id: 5,
          slug: 'concurrent-masterclass-1',
          ...dto,
        });

      const result = await service.createCourse(dto);
      expect(result.slug).toBe('concurrent-masterclass-1');
      expect(prisma.course.create).toHaveBeenCalledTimes(2);
    });

    it('should throw ConflictException if custom slug collides with P2002 on create', async () => {
      const dto = {
        title: 'Custom Slug Course',
        slug: 'custom-slug',
        description: 'Desc',
        category: 'General',
        level: 'BEGINNER',
      };
      prisma.course.findUnique.mockResolvedValueOnce(null);
      const p2002Error = new Error('Unique constraint failed on the constraint: courses_slug_key');
      (p2002Error as any).code = 'P2002';
      (p2002Error as any).meta = { target: ['slug'] };
      prisma.course.create.mockRejectedValueOnce(p2002Error);

      await expect(service.createCourse(dto)).rejects.toThrow(ConflictException);
    });
  });

  describe('findAll', () => {
    it('should return paginated courses with filters', async () => {
      const mockCourses = [
        { id: 1, title: 'Course 1', deletedAt: null },
        { id: 2, title: 'Course 2', deletedAt: null },
      ];
      prisma.course.findMany.mockResolvedValueOnce(mockCourses);
      prisma.course.count.mockResolvedValueOnce(2);

      const result = await service.findAll({ page: 1, limit: 10, category: 'Backend', search: 'Course' });
      expect(result.data).toEqual(mockCourses);
      expect(result.total).toBe(2);
      expect(result.page).toBe(1);
      expect(prisma.course.findMany).toHaveBeenCalledWith(
        expect.objectContaining({
          where: expect.objectContaining({
            category: 'Backend',
            deletedAt: null,
            OR: [
              { title: { contains: 'Course', mode: 'insensitive' } },
              { description: { contains: 'Course', mode: 'insensitive' } },
            ],
          }),
        }),
      );
    });
  });

  describe('findOneById', () => {
    it('should return course by id with modules and lessons', async () => {
      const course = { id: 1, title: 'Go Course', deletedAt: null, modules: [] };
      prisma.course.findUnique.mockResolvedValueOnce(course);

      const result = await service.findOneById(1);
      expect(result).toEqual(course);
    });

    it('should throw NotFoundException if course not found or deleted', async () => {
      prisma.course.findUnique.mockResolvedValueOnce(null);
      await expect(service.findOneById(999)).rejects.toThrow(NotFoundException);

      prisma.course.findUnique.mockResolvedValueOnce({ id: 1, deletedAt: new Date() });
      await expect(service.findOneById(1)).rejects.toThrow(NotFoundException);
    });
  });

  describe('findOneBySlug', () => {
    it('should return course by slug', async () => {
      const course = { id: 1, slug: 'go-course', title: 'Go Course', deletedAt: null };
      prisma.course.findFirst.mockResolvedValueOnce(course);

      const result = await service.findOneBySlug('go-course');
      expect(result).toEqual(course);
    });

    it('should throw NotFoundException if slug not found', async () => {
      prisma.course.findFirst.mockResolvedValueOnce(null);
      await expect(service.findOneBySlug('unknown')).rejects.toThrow(NotFoundException);
    });
  });

  describe('updateCourse', () => {
    it('should update course metadata', async () => {
      prisma.course.findUnique.mockResolvedValueOnce({ id: 1, slug: 'old-slug', deletedAt: null });
      prisma.course.update.mockResolvedValueOnce({ id: 1, title: 'Updated Title' });

      const result = await service.updateCourse(1, { title: 'Updated Title' });
      expect(result.title).toBe('Updated Title');
    });

    it('should throw ConflictException if updated slug is taken by another course', async () => {
      prisma.course.findUnique
        .mockResolvedValueOnce({ id: 1, slug: 'old-slug', deletedAt: null })
        .mockResolvedValueOnce({ id: 2, slug: 'new-slug', deletedAt: null });

      await expect(service.updateCourse(1, { slug: 'new-slug' })).rejects.toThrow(ConflictException);
    });

    it('should throw NotFoundException if course does not exist', async () => {
      prisma.course.findUnique.mockResolvedValueOnce(null);
      await expect(service.updateCourse(999, { title: 'Test' })).rejects.toThrow(NotFoundException);
    });
  });

  describe('deleteCourse', () => {
    it('should soft delete course', async () => {
      prisma.course.findUnique.mockResolvedValueOnce({ id: 1, deletedAt: null });
      prisma.course.update.mockResolvedValueOnce({ id: 1, deletedAt: new Date() });

      const result = await service.deleteCourse(1);
      expect(result.deletedAt).toBeDefined();
    });

    it('should throw NotFoundException if course does not exist', async () => {
      prisma.course.findUnique.mockResolvedValueOnce(null);
      await expect(service.deleteCourse(999)).rejects.toThrow(NotFoundException);
    });
  });

  describe('createModule', () => {
    it('should create module with explicit orderIndex', async () => {
      prisma.course.findUnique.mockResolvedValueOnce({ id: 1, deletedAt: null });
      prisma.courseModule.create.mockResolvedValueOnce({
        id: 10,
        courseId: 1,
        title: 'Modul 1',
        orderIndex: 0,
      });

      const result = await service.createModule(1, { title: 'Modul 1', orderIndex: 0 });
      expect(result.orderIndex).toBe(0);
    });

    it('should auto-assign orderIndex when omitted', async () => {
      prisma.course.findUnique.mockResolvedValueOnce({ id: 1, deletedAt: null });
      prisma.courseModule.count.mockResolvedValueOnce(3);
      prisma.courseModule.create.mockResolvedValueOnce({
        id: 13,
        courseId: 1,
        title: 'Modul 4',
        orderIndex: 3,
      });

      const result = await service.createModule(1, { title: 'Modul 4' });
      expect(result.orderIndex).toBe(3);
    });

    it('should throw NotFoundException if parent course not found', async () => {
      prisma.course.findUnique.mockResolvedValueOnce(null);
      await expect(service.createModule(999, { title: 'Module' })).rejects.toThrow(NotFoundException);
    });
  });

  describe('getModules', () => {
    it('should return active modules ordered by orderIndex', async () => {
      prisma.course.findUnique.mockResolvedValueOnce({ id: 1, deletedAt: null });
      prisma.courseModule.findMany.mockResolvedValueOnce([
        { id: 10, orderIndex: 0 },
        { id: 11, orderIndex: 1 },
      ]);

      const result = await service.getModules(1);
      expect(result).toHaveLength(2);
    });

    it('should throw NotFoundException if course not found', async () => {
      prisma.course.findUnique.mockResolvedValueOnce(null);
      await expect(service.getModules(999)).rejects.toThrow(NotFoundException);
    });
  });

  describe('updateModule', () => {
    it('should update module title and orderIndex', async () => {
      prisma.courseModule.findUnique.mockResolvedValueOnce({ id: 10, courseId: 1, deletedAt: null });
      prisma.courseModule.update.mockResolvedValueOnce({ id: 10, title: 'Updated Module' });

      const result = await service.updateModule(1, 10, { title: 'Updated Module' });
      expect(result.title).toBe('Updated Module');
    });

    it('should throw NotFoundException if module does not belong to course', async () => {
      prisma.courseModule.findUnique.mockResolvedValueOnce({ id: 10, courseId: 2, deletedAt: null });
      await expect(service.updateModule(1, 10, { title: 'Test' })).rejects.toThrow(NotFoundException);
    });
  });

  describe('deleteModule', () => {
    it('should soft delete module', async () => {
      prisma.courseModule.findUnique.mockResolvedValueOnce({ id: 10, courseId: 1, deletedAt: null });
      prisma.courseModule.update.mockResolvedValueOnce({ id: 10, deletedAt: new Date() });

      const result = await service.deleteModule(1, 10);
      expect(result.deletedAt).toBeDefined();
    });

    it('should throw NotFoundException if module not found', async () => {
      prisma.courseModule.findUnique.mockResolvedValueOnce(null);
      await expect(service.deleteModule(1, 999)).rejects.toThrow(NotFoundException);
    });
  });

  describe('reorderModules', () => {
    it('should reorder modules atomically in transaction', async () => {
      prisma.course.findUnique.mockResolvedValueOnce({ id: 1, deletedAt: null });
      prisma.courseModule.findMany.mockResolvedValueOnce([
        { id: 10, courseId: 1 },
        { id: 11, courseId: 1 },
      ]);
      prisma.courseModule.update
        .mockResolvedValueOnce({ id: 11, orderIndex: 0 })
        .mockResolvedValueOnce({ id: 10, orderIndex: 1 });

      const result = await service.reorderModules(1, { orderedIds: [11, 10] });
      expect(result).toEqual({ success: true });
      expect(prisma.courseModule.update).toHaveBeenCalledTimes(2);
    });

    it('should throw BadRequestException on duplicate IDs', async () => {
      prisma.course.findUnique.mockResolvedValueOnce({ id: 1, deletedAt: null });
      await expect(service.reorderModules(1, { orderedIds: [10, 10] })).rejects.toThrow(BadRequestException);
    });

    it('should throw BadRequestException on empty array', async () => {
      prisma.course.findUnique.mockResolvedValueOnce({ id: 1, deletedAt: null });
      await expect(service.reorderModules(1, { orderedIds: [] })).rejects.toThrow(BadRequestException);
    });

    it('should throw BadRequestException if ID belongs to another course', async () => {
      prisma.course.findUnique.mockResolvedValueOnce({ id: 1, deletedAt: null });
      prisma.courseModule.findMany.mockResolvedValueOnce([{ id: 10, courseId: 1 }]);
      await expect(service.reorderModules(1, { orderedIds: [10, 999] })).rejects.toThrow(BadRequestException);
    });

    it('should execute updates in ascending ID order to prevent InnoDB deadlocks', async () => {
      prisma.course.findUnique.mockResolvedValueOnce({ id: 1, deletedAt: null });
      prisma.courseModule.findMany.mockResolvedValueOnce([
        { id: 10, courseId: 1 },
        { id: 20, courseId: 1 },
        { id: 30, courseId: 1 },
      ]);
      const updateOrder: number[] = [];
      prisma.courseModule.update.mockImplementation(async ({ where }: any) => {
        updateOrder.push(where.id);
        return { id: where.id };
      });

      await service.reorderModules(1, { orderedIds: [30, 10, 20] });
      // Monotonic ascending order
      expect(updateOrder).toEqual([10, 20, 30]);
    });
  });
});
