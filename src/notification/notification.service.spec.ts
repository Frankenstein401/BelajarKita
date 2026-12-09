import { Test, TestingModule } from '@nestjs/testing';
import { ForbiddenException, NotFoundException } from '@nestjs/common';
import { NotificationService } from './notification.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { NotificationType } from '../generated/prisma/enums.js';
import { describe, it, expect, beforeEach, vi } from 'vitest';

describe('NotificationService', () => {
  let service: NotificationService;
  let prisma: {
    userNotification: {
      findMany: ReturnType<typeof vi.fn>;
      count: ReturnType<typeof vi.fn>;
      findUnique: ReturnType<typeof vi.fn>;
      update: ReturnType<typeof vi.fn>;
      updateMany: ReturnType<typeof vi.fn>;
      create: ReturnType<typeof vi.fn>;
    };
  };

  beforeEach(async () => {
    prisma = {
      userNotification: {
        findMany: vi.fn(),
        count: vi.fn(),
        findUnique: vi.fn(),
        update: vi.fn(),
        updateMany: vi.fn(),
        create: vi.fn(),
      },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        NotificationService,
        {
          provide: PrismaService,
          useValue: prisma,
        },
      ],
    }).compile();

    service = module.get<NotificationService>(NotificationService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('getNotifications', () => {
    it('should return paginated notifications with default page=1, limit=20 ordered by createdAt desc', async () => {
      const mockItems = [
        {
          id: 2,
          uuid: 'notif-2',
          recipientId: 10,
          title: 'Balasan baru',
          message: 'Seseorang membalas diskusi Anda',
          notificationType: NotificationType.DISCUSSION,
          targetUrl: '/discussions/1',
          isRead: false,
          readAt: null,
          createdAt: new Date('2026-11-21T02:00:00Z'),
        },
      ];
      prisma.userNotification.findMany.mockResolvedValue(mockItems);
      prisma.userNotification.count.mockResolvedValue(1);

      const result = await service.getNotifications(10);

      expect(result).toEqual({
        data: mockItems,
        total: 1,
        page: 1,
        limit: 20,
        totalPages: 1,
      });
      expect(prisma.userNotification.findMany).toHaveBeenCalledWith({
        where: { recipientId: 10 },
        skip: 0,
        take: 20,
        orderBy: { createdAt: 'desc' },
      });
      expect(prisma.userNotification.count).toHaveBeenCalledWith({
        where: { recipientId: 10 },
      });
    });

    it('should apply custom page and limit with accurate skip and totalPages', async () => {
      prisma.userNotification.findMany.mockResolvedValue([]);
      prisma.userNotification.count.mockResolvedValue(12);

      const result = await service.getNotifications(10, { page: 2, limit: 5 });

      expect(result).toEqual({
        data: [],
        total: 12,
        page: 2,
        limit: 5,
        totalPages: 3,
      });
      expect(prisma.userNotification.findMany).toHaveBeenCalledWith({
        where: { recipientId: 10 },
        skip: 5,
        take: 5,
        orderBy: { createdAt: 'desc' },
      });
    });

    it('should clamp limit > 100 to 100', async () => {
      prisma.userNotification.findMany.mockResolvedValue([]);
      prisma.userNotification.count.mockResolvedValue(0);

      const result = await service.getNotifications(10, { page: 1, limit: 500 });

      expect(result).toEqual({
        data: [],
        total: 0,
        page: 1,
        limit: 100,
        totalPages: 0,
      });
      expect(prisma.userNotification.findMany).toHaveBeenCalledWith({
        where: { recipientId: 10 },
        skip: 0,
        take: 100,
        orderBy: { createdAt: 'desc' },
      });
    });

    it('should filter by isRead=false when unreadOnly is true', async () => {
      prisma.userNotification.findMany.mockResolvedValue([]);
      prisma.userNotification.count.mockResolvedValue(0);

      await service.getNotifications(10, { unreadOnly: true, page: 1, limit: 10 });

      expect(prisma.userNotification.findMany).toHaveBeenCalledWith({
        where: { recipientId: 10, isRead: false },
        skip: 0,
        take: 10,
        orderBy: { createdAt: 'desc' },
      });
      expect(prisma.userNotification.count).toHaveBeenCalledWith({
        where: { recipientId: 10, isRead: false },
      });
    });

    it('should not filter by isRead when unreadOnly is false', async () => {
      prisma.userNotification.findMany.mockResolvedValue([]);
      prisma.userNotification.count.mockResolvedValue(0);

      await service.getNotifications(10, { unreadOnly: false, page: 1, limit: 20 });

      expect(prisma.userNotification.findMany).toHaveBeenCalledWith({
        where: { recipientId: 10 },
        skip: 0,
        take: 20,
        orderBy: { createdAt: 'desc' },
      });
      expect(prisma.userNotification.count).toHaveBeenCalledWith({
        where: { recipientId: 10 },
      });
    });

    it('should handle empty results cleanly', async () => {
      prisma.userNotification.findMany.mockResolvedValue([]);
      prisma.userNotification.count.mockResolvedValue(0);

      const result = await service.getNotifications(99, { page: 1, limit: 20 });

      expect(result).toEqual({
        data: [],
        total: 0,
        page: 1,
        limit: 20,
        totalPages: 0,
      });
    });
  });

  describe('getUnreadCount', () => {
    it('should return non-zero unreadCount for user', async () => {
      prisma.userNotification.count.mockResolvedValue(7);

      const result = await service.getUnreadCount(10);

      expect(result).toEqual({ unreadCount: 7 });
      expect(prisma.userNotification.count).toHaveBeenCalledWith({
        where: { recipientId: 10, isRead: false },
      });
    });

    it('should return unreadCount 0 when user has no unread notifications', async () => {
      prisma.userNotification.count.mockResolvedValue(0);

      const result = await service.getUnreadCount(10);

      expect(result).toEqual({ unreadCount: 0 });
    });
  });

  describe('markAsRead', () => {
    it('should mark unread notification as read with readAt timestamp', async () => {
      const existing = {
        id: 5,
        uuid: 'notif-5',
        recipientId: 10,
        title: 'Bounty Diterima',
        message: 'Selamat!',
        notificationType: NotificationType.DISCUSSION,
        targetUrl: '/discussions/12',
        isRead: false,
        readAt: null,
        createdAt: new Date('2026-11-21T01:00:00Z'),
      };
      const updated = {
        ...existing,
        isRead: true,
        readAt: new Date('2026-11-21T03:00:00Z'),
      };

      prisma.userNotification.findUnique.mockResolvedValue(existing);
      prisma.userNotification.update.mockResolvedValue(updated);

      const result = await service.markAsRead(10, 5);

      expect(result).toEqual(updated);
      expect(prisma.userNotification.findUnique).toHaveBeenCalledWith({
        where: { id: 5 },
      });
      expect(prisma.userNotification.update).toHaveBeenCalledWith({
        where: { id: 5 },
        data: {
          isRead: true,
          readAt: expect.any(Date),
        },
      });
    });

    it('should be idempotent when notification is already read and avoid redundant update', async () => {
      const originalReadAt = new Date('2026-11-20T12:00:00Z');
      const existing = {
        id: 5,
        uuid: 'notif-5',
        recipientId: 10,
        title: 'Sudah dibaca',
        message: 'Pesan',
        notificationType: NotificationType.SYSTEM,
        targetUrl: null,
        isRead: true,
        readAt: originalReadAt,
        createdAt: new Date('2026-11-20T10:00:00Z'),
      };

      prisma.userNotification.findUnique.mockResolvedValue(existing);

      const result = await service.markAsRead(10, 5);

      expect(result).toEqual(existing);
      expect(result.readAt).toBe(originalReadAt);
      expect(prisma.userNotification.update).not.toHaveBeenCalled();
    });

    it('should throw NotFoundException when notification does not exist', async () => {
      prisma.userNotification.findUnique.mockResolvedValue(null);

      await expect(service.markAsRead(10, 999)).rejects.toThrow(
        new NotFoundException('Notifikasi tidak ditemukan'),
      );
      expect(prisma.userNotification.update).not.toHaveBeenCalled();
    });

    it('should throw ForbiddenException when notification belongs to another user', async () => {
      prisma.userNotification.findUnique.mockResolvedValue({
        id: 5,
        recipientId: 20,
        isRead: false,
      });

      await expect(service.markAsRead(10, 5)).rejects.toThrow(
        new ForbiddenException('Anda tidak memiliki akses ke notifikasi ini'),
      );
      expect(prisma.userNotification.update).not.toHaveBeenCalled();
    });
  });

  describe('markAllAsRead', () => {
    it('should mark all unread notifications as read and return updatedCount', async () => {
      prisma.userNotification.updateMany.mockResolvedValue({ count: 4 });

      const result = await service.markAllAsRead(10);

      expect(result).toEqual({
        message: 'Semua notifikasi ditandai telah dibaca',
        updatedCount: 4,
      });
      expect(prisma.userNotification.updateMany).toHaveBeenCalledWith({
        where: { recipientId: 10, isRead: false },
        data: { isRead: true, readAt: expect.any(Date) },
      });
    });

    it('should return updatedCount 0 when no unread notifications exist', async () => {
      prisma.userNotification.updateMany.mockResolvedValue({ count: 0 });

      const result = await service.markAllAsRead(10);

      expect(result).toEqual({
        message: 'Semua notifikasi ditandai telah dibaca',
        updatedCount: 0,
      });
    });
  });

  describe('sendNotification', () => {
    it('should create notification via this.prisma when tx is omitted and preserve targetUrl', async () => {
      const created = {
        id: 1,
        uuid: 'notif-1',
        recipientId: 10,
        title: 'Balasan Baru',
        message: 'Ada balasan di diskusi Anda',
        notificationType: NotificationType.DISCUSSION,
        targetUrl: '/discussions/42',
        isRead: false,
        readAt: null,
        createdAt: new Date(),
      };
      prisma.userNotification.create.mockResolvedValue(created);

      const result = await service.sendNotification({
        recipientId: 10,
        title: 'Balasan Baru',
        message: 'Ada balasan di diskusi Anda',
        notificationType: NotificationType.DISCUSSION,
        targetUrl: '/discussions/42',
      });

      expect(result).toEqual(created);
      expect(prisma.userNotification.create).toHaveBeenCalledWith({
        data: {
          recipientId: 10,
          title: 'Balasan Baru',
          message: 'Ada balasan di diskusi Anda',
          notificationType: NotificationType.DISCUSSION,
          targetUrl: '/discussions/42',
        },
      });
    });

    it('should default targetUrl to null when omitted', async () => {
      prisma.userNotification.create.mockResolvedValue({ id: 2, targetUrl: null });

      await service.sendNotification({
        recipientId: 10,
        title: 'Pengumuman',
        message: 'Pemeliharaan sistem',
        notificationType: NotificationType.SYSTEM,
      });

      expect(prisma.userNotification.create).toHaveBeenCalledWith({
        data: {
          recipientId: 10,
          title: 'Pengumuman',
          message: 'Pemeliharaan sistem',
          notificationType: NotificationType.SYSTEM,
          targetUrl: null,
        },
      });
    });

    it('should use provided tx client without calling this.prisma.userNotification.create', async () => {
      const mockTx = {
        userNotification: {
          create: vi.fn().mockResolvedValue({
            id: 99,
            recipientId: 15,
            title: 'Jawaban Terbaik',
            message: 'Selamat, jawaban Anda terpilih dan mendapatkan 50 koin!',
            notificationType: NotificationType.DISCUSSION,
            targetUrl: '/discussions/7',
          }),
        },
      };

      const result = await service.sendNotification(
        {
          recipientId: 15,
          title: 'Jawaban Terbaik',
          message: 'Selamat, jawaban Anda terpilih dan mendapatkan 50 koin!',
          notificationType: NotificationType.DISCUSSION,
          targetUrl: '/discussions/7',
        },
        mockTx as any,
      );

      expect(result.id).toBe(99);
      expect(mockTx.userNotification.create).toHaveBeenCalledWith({
        data: {
          recipientId: 15,
          title: 'Jawaban Terbaik',
          message: 'Selamat, jawaban Anda terpilih dan mendapatkan 50 koin!',
          notificationType: NotificationType.DISCUSSION,
          targetUrl: '/discussions/7',
        },
      });
      expect(prisma.userNotification.create).not.toHaveBeenCalled();
    });
  });
});
