import { Test, TestingModule } from '@nestjs/testing';
import { ForbiddenException, NotFoundException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { NotificationController } from './notification.controller.js';
import { NotificationService } from './notification.service.js';
import { QueryNotificationDto } from './dto/query-notification.dto.js';
import { NotificationType } from '../generated/prisma/enums.js';
import { describe, it, expect, beforeEach, vi } from 'vitest';

describe('NotificationController', () => {
  let controller: NotificationController;
  let service: {
    getNotifications: ReturnType<typeof vi.fn>;
    getUnreadCount: ReturnType<typeof vi.fn>;
    markAsRead: ReturnType<typeof vi.fn>;
    markAllAsRead: ReturnType<typeof vi.fn>;
  };

  beforeEach(async () => {
    service = {
      getNotifications: vi.fn(),
      getUnreadCount: vi.fn(),
      markAsRead: vi.fn(),
      markAllAsRead: vi.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [NotificationController],
      providers: [
        {
          provide: NotificationService,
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

    controller = module.get<NotificationController>(NotificationController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should return paginated notifications for current user', async () => {
    const paginatedResult = {
      data: [
        {
          id: 1,
          uuid: 'notif-1',
          recipientId: 10,
          title: 'Balasan Baru',
          message: 'Ada balasan baru',
          notificationType: NotificationType.DISCUSSION,
          targetUrl: '/discussions/1',
          isRead: false,
          readAt: null,
          createdAt: new Date(),
        },
      ],
      total: 1,
      page: 1,
      limit: 20,
      totalPages: 1,
    };
    service.getNotifications.mockResolvedValue(paginatedResult);

    const query: QueryNotificationDto = { unreadOnly: true, page: 1, limit: 20 };
    const result = await controller.getNotifications(10, query);

    expect(result).toEqual(paginatedResult);
    expect(service.getNotifications).toHaveBeenCalledWith(10, query);
  });

  it('should return unread notification count for current user', async () => {
    service.getUnreadCount.mockResolvedValue({ unreadCount: 5 });

    const result = await controller.getUnreadCount(10);

    expect(result).toEqual({ unreadCount: 5 });
    expect(service.getUnreadCount).toHaveBeenCalledWith(10);
  });

  it('should mark all notifications as read for current user', async () => {
    const mockResponse = {
      message: 'Semua notifikasi ditandai telah dibaca',
      updatedCount: 3,
    };
    service.markAllAsRead.mockResolvedValue(mockResponse);

    const result = await controller.markAllAsRead(10);

    expect(result).toEqual(mockResponse);
    expect(service.markAllAsRead).toHaveBeenCalledWith(10);
  });

  it('should mark single notification as read for current user', async () => {
    const updatedNotif = {
      id: 7,
      recipientId: 10,
      isRead: true,
      readAt: new Date(),
    };
    service.markAsRead.mockResolvedValue(updatedNotif);

    const result = await controller.markAsRead(10, 7);

    expect(result).toEqual(updatedNotif);
    expect(service.markAsRead).toHaveBeenCalledWith(10, 7);
  });

  it('should propagate NotFoundException and ForbiddenException from markAsRead', async () => {
    service.markAsRead.mockRejectedValueOnce(
      new NotFoundException('Notifikasi tidak ditemukan'),
    );
    await expect(controller.markAsRead(10, 999)).rejects.toThrow(
      NotFoundException,
    );

    service.markAsRead.mockRejectedValueOnce(
      new ForbiddenException('Anda tidak memiliki akses ke notifikasi ini'),
    );
    await expect(controller.markAsRead(10, 5)).rejects.toThrow(
      ForbiddenException,
    );
  });
});

describe('QueryNotificationDto', () => {
  it('should use default page=1, limit=20, unreadOnly=undefined on empty input', async () => {
    const dto = plainToInstance(QueryNotificationDto, {});
    const errors = await validate(dto);

    expect(errors).toHaveLength(0);
    expect(dto.page).toBe(1);
    expect(dto.limit).toBe(20);
    expect(dto.unreadOnly).toBeUndefined();
  });

  it('should transform string "true", page, and limit query parameters properly', async () => {
    const dto = plainToInstance(QueryNotificationDto, {
      unreadOnly: 'true',
      page: '2',
      limit: '15',
    });
    const errors = await validate(dto);

    expect(errors).toHaveLength(0);
    expect(dto.unreadOnly).toBe(true);
    expect(dto.page).toBe(2);
    expect(dto.limit).toBe(15);
  });

  it('should transform string "false" to boolean false (not true)', async () => {
    const dto = plainToInstance(QueryNotificationDto, {
      unreadOnly: 'false',
    });
    const errors = await validate(dto);

    expect(errors).toHaveLength(0);
    expect(dto.unreadOnly).toBe(false);
  });

  it('should preserve boolean values for unreadOnly', async () => {
    const dtoTrue = plainToInstance(QueryNotificationDto, { unreadOnly: true });
    const dtoFalse = plainToInstance(QueryNotificationDto, {
      unreadOnly: false,
    });

    expect(await validate(dtoTrue)).toHaveLength(0);
    expect(await validate(dtoFalse)).toHaveLength(0);
    expect(dtoTrue.unreadOnly).toBe(true);
    expect(dtoFalse.unreadOnly).toBe(false);
  });

  it('should reject invalid unreadOnly string and invalid page/limit numbers', async () => {
    const invalidBool = plainToInstance(QueryNotificationDto, {
      unreadOnly: 'invalid',
    });
    const invalidPage = plainToInstance(QueryNotificationDto, { page: '0' });
    const invalidLimit = plainToInstance(QueryNotificationDto, { limit: '-1' });
    const floatPage = plainToInstance(QueryNotificationDto, { page: '1.5' });

    expect((await validate(invalidBool)).length).toBeGreaterThan(0);
    expect((await validate(invalidPage)).length).toBeGreaterThan(0);
    expect((await validate(invalidLimit)).length).toBeGreaterThan(0);
    expect((await validate(floatPage)).length).toBeGreaterThan(0);
  });

  it('should reject unknown properties under whitelist + forbidNonWhitelisted', async () => {
    const dto = plainToInstance(QueryNotificationDto, {
      unreadOnly: 'true',
      unknownField: 'hack',
    });
    const errors = await validate(dto, {
      whitelist: true,
      forbidNonWhitelisted: true,
    });

    expect(errors.length).toBeGreaterThan(0);
  });

  it('should normalize empty query strings to defaults and reject booleans or overflow values', async () => {
    const blankDto = plainToInstance(QueryNotificationDto, {
      unreadOnly: '',
      page: '',
      limit: '   ',
    });
    expect(await validate(blankDto)).toHaveLength(0);
    expect(blankDto.unreadOnly).toBeUndefined();
    expect(blankDto.page).toBe(1);
    expect(blankDto.limit).toBe(20);

    const boolLimitDto = plainToInstance(QueryNotificationDto, { limit: true });
    const boolPageDto = plainToInstance(QueryNotificationDto, { page: false });
    const overflowPageDto = plainToInstance(QueryNotificationDto, {
      page: '999999999999999999',
    });
    const maxValidPageDto = plainToInstance(QueryNotificationDto, {
      page: '999999',
    });
    const overflowLimitDto = plainToInstance(QueryNotificationDto, {
      limit: '99999999999999999999',
    });

    expect((await validate(boolLimitDto)).length).toBeGreaterThan(0);
    expect((await validate(boolPageDto)).length).toBeGreaterThan(0);
    expect((await validate(overflowPageDto)).length).toBeGreaterThan(0);
    expect(await validate(maxValidPageDto)).toHaveLength(0);
    expect((await validate(overflowLimitDto)).length).toBeGreaterThan(0);
  });
});
