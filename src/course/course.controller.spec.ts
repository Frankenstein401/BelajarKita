import { Test, TestingModule } from '@nestjs/testing';
import { CourseController } from './course.controller.js';
import { CourseService } from './course.service.js';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { describe, it, expect, beforeEach, vi } from 'vitest';

describe('CourseController', () => {
  let controller: CourseController;
  let service: {
    findAll: any;
    findOneById: any;
    findOneBySlug: any;
    createCourse: any;
    updateCourse: any;
    deleteCourse: any;
    createModule: any;
    getModules: any;
    reorderModules: any;
    updateModule: any;
    deleteModule: any;
  };

  beforeEach(async () => {
    service = {
      findAll: vi.fn(),
      findOneById: vi.fn(),
      findOneBySlug: vi.fn(),
      createCourse: vi.fn(),
      updateCourse: vi.fn(),
      deleteCourse: vi.fn(),
      createModule: vi.fn(),
      getModules: vi.fn(),
      reorderModules: vi.fn(),
      updateModule: vi.fn(),
      deleteModule: vi.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [CourseController],
      providers: [
        {
          provide: CourseService,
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

    controller = module.get<CourseController>(CourseController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should call findAll', async () => {
    service.findAll.mockResolvedValueOnce({ data: [], total: 0 });
    const result = await controller.findAll({});
    expect(service.findAll).toHaveBeenCalledWith({});
    expect(result).toEqual({ data: [], total: 0 });
  });

  it('should call findOneById', async () => {
    service.findOneById.mockResolvedValueOnce({ id: 1, title: 'Course 1' });
    const result = await controller.findOneById(1);
    expect(service.findOneById).toHaveBeenCalledWith(1);
    expect(result).toEqual({ id: 1, title: 'Course 1' });
  });

  it('should call findOneBySlug', async () => {
    service.findOneBySlug.mockResolvedValueOnce({ id: 1, slug: 'course-1' });
    const result = await controller.findOneBySlug('course-1');
    expect(service.findOneBySlug).toHaveBeenCalledWith('course-1');
    expect(result).toEqual({ id: 1, slug: 'course-1' });
  });

  it('should call create', async () => {
    const dto = { title: 'New Course', description: 'Desc', category: 'Web', level: 'BEGINNER' };
    service.createCourse.mockResolvedValueOnce({ id: 1, ...dto });
    const result = await controller.create(dto);
    expect(service.createCourse).toHaveBeenCalledWith(dto);
    expect(result).toEqual({ id: 1, ...dto });
  });

  it('should call update', async () => {
    const dto = { title: 'Updated Course' };
    service.updateCourse.mockResolvedValueOnce({ id: 1, ...dto });
    const result = await controller.update(1, dto);
    expect(service.updateCourse).toHaveBeenCalledWith(1, dto);
    expect(result).toEqual({ id: 1, ...dto });
  });

  it('should call remove', async () => {
    service.deleteCourse.mockResolvedValueOnce({ id: 1, deletedAt: new Date() });
    const result = await controller.remove(1);
    expect(service.deleteCourse).toHaveBeenCalledWith(1);
    expect(result.deletedAt).toBeDefined();
  });

  it('should call createModule', async () => {
    const dto = { title: 'Modul 1', orderIndex: 0 };
    service.createModule.mockResolvedValueOnce({ id: 10, ...dto });
    const result = await controller.createModule(1, dto);
    expect(service.createModule).toHaveBeenCalledWith(1, dto);
    expect(result).toEqual({ id: 10, ...dto });
  });

  it('should call getModules', async () => {
    service.getModules.mockResolvedValueOnce([{ id: 10 }]);
    const result = await controller.getModules(1);
    expect(service.getModules).toHaveBeenCalledWith(1);
    expect(result).toEqual([{ id: 10 }]);
  });

  it('should call reorderModules', async () => {
    const dto = { orderedIds: [11, 10] };
    service.reorderModules.mockResolvedValueOnce({ success: true });
    const result = await controller.reorderModules(1, dto);
    expect(service.reorderModules).toHaveBeenCalledWith(1, dto);
    expect(result).toEqual({ success: true });
  });

  it('should call updateModule', async () => {
    const dto = { title: 'Updated Module' };
    service.updateModule.mockResolvedValueOnce({ id: 10, ...dto });
    const result = await controller.updateModule(1, 10, dto);
    expect(service.updateModule).toHaveBeenCalledWith(1, 10, dto);
    expect(result).toEqual({ id: 10, ...dto });
  });

  it('should call removeModule', async () => {
    service.deleteModule.mockResolvedValueOnce({ id: 10, deletedAt: new Date() });
    const result = await controller.removeModule(1, 10);
    expect(service.deleteModule).toHaveBeenCalledWith(1, 10);
    expect(result.deletedAt).toBeDefined();
  });
});
