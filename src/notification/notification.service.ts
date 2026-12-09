import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import type { Prisma, UserNotification } from '../generated/prisma/client.js';
import { NotificationType } from '../generated/prisma/enums.js';
import { QueryNotificationDto } from './dto/query-notification.dto.js';

export interface SendNotificationParams {
  recipientId: number;
  title: string;
  message: string;
  notificationType: NotificationType;
  targetUrl?: string;
}

@Injectable()
export class NotificationService {
  constructor(private readonly prisma: PrismaService) {}

  async sendNotification(
    params: SendNotificationParams,
    tx?: Prisma.TransactionClient,
  ): Promise<UserNotification> {
    const db: Prisma.TransactionClient = tx ?? this.prisma;
    return db.userNotification.create({
      data: {
        recipientId: params.recipientId,
        title: params.title,
        message: params.message,
        notificationType: params.notificationType,
        targetUrl: params.targetUrl ?? null,
      },
    });
  }

  async getNotifications(userId: number, query?: QueryNotificationDto) {
    const page = Math.max(1, Number(query?.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(query?.limit) || 20));
    const skip = (page - 1) * limit;

    const where: Prisma.UserNotificationWhereInput = {
      recipientId: userId,
      ...(query?.unreadOnly === true ? { isRead: false } : {}),
    };

    const [data, total] = await Promise.all([
      this.prisma.userNotification.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.userNotification.count({ where }),
    ]);

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async getUnreadCount(userId: number): Promise<{ unreadCount: number }> {
    const unreadCount = await this.prisma.userNotification.count({
      where: {
        recipientId: userId,
        isRead: false,
      },
    });

    return { unreadCount };
  }

  async markAsRead(
    userId: number,
    notificationId: number,
  ): Promise<UserNotification> {
    const notification = await this.prisma.userNotification.findUnique({
      where: { id: notificationId },
    });

    if (!notification) {
      throw new NotFoundException('Notifikasi tidak ditemukan');
    }

    if (notification.recipientId !== userId) {
      throw new ForbiddenException(
        'Anda tidak memiliki akses ke notifikasi ini',
      );
    }

    if (notification.isRead) {
      return notification;
    }

    return this.prisma.userNotification.update({
      where: { id: notificationId },
      data: {
        isRead: true,
        readAt: new Date(),
      },
    });
  }

  async markAllAsRead(
    userId: number,
  ): Promise<{ message: string; updatedCount: number }> {
    const result = await this.prisma.userNotification.updateMany({
      where: {
        recipientId: userId,
        isRead: false,
      },
      data: {
        isRead: true,
        readAt: new Date(),
      },
    });

    return {
      message: 'Semua notifikasi ditandai telah dibaca',
      updatedCount: result.count,
    };
  }
}
