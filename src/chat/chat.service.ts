import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { Role } from '../generated/prisma/enums.js';
import type { AuthenticatedUser } from '../auth/decorators/current-user.decorator.js';
import type { QueryChatMessagesDto } from './dto/query-chat-messages.dto.js';
import type { SendChatMessageDto } from './dto/send-chat-message.dto.js';
import {
  MAX_CHAT_ROOM_LENGTH,
  normalizeChatRoom,
  type ChatMessageDeletedPayload,
  type ChatMessageItem,
  type ChatMessagesResponse,
  type ChatReplyToSummary,
  type ChatSenderSummary,
} from './chat.utils.js';

interface RawSenderRow {
  id: number;
  uuid: string;
  username: string;
  role: Role;
  profile: {
    fullName: string;
    avatarUrl: string | null;
    reputationPoints: number;
  } | null;
}

interface RawReplyToRow {
  id: number;
  uuid: string;
  message: string;
  deletedAt: Date | null;
  sender: RawSenderRow;
}

interface RawChatMessageRow {
  id: number;
  uuid: string;
  room: string;
  message: string;
  senderId: number;
  replyToId: number | null;
  createdAt: Date;
  sender: RawSenderRow;
  replyTo: RawReplyToRow | null;
}

const CHAT_SENDER_SELECT = {
  id: true,
  uuid: true,
  username: true,
  role: true,
  profile: {
    select: {
      fullName: true,
      avatarUrl: true,
      reputationPoints: true,
    },
  },
} as const;

const CHAT_MESSAGE_SELECT = {
  id: true,
  uuid: true,
  room: true,
  message: true,
  senderId: true,
  replyToId: true,
  createdAt: true,
  sender: {
    select: CHAT_SENDER_SELECT,
  },
  replyTo: {
    select: {
      id: true,
      uuid: true,
      message: true,
      deletedAt: true,
      sender: {
        select: CHAT_SENDER_SELECT,
      },
    },
  },
} as const;

@Injectable()
export class ChatService {
  constructor(private readonly prisma: PrismaService) {}

  async getMessages(query: QueryChatMessagesDto): Promise<ChatMessagesResponse> {
    const room = normalizeChatRoom(query.room);
    const limit = query.limit ?? 50;

    const rows = (await this.prisma.globalChatMessage.findMany({
      where: {
        room,
        deletedAt: null,
        ...(query.beforeId !== undefined ? { id: { lt: query.beforeId } } : {}),
      },
      orderBy: { id: 'desc' },
      take: limit + 1,
      select: CHAT_MESSAGE_SELECT,
    })) as unknown as RawChatMessageRow[];

    const hasMore = rows.length > limit;
    const chronologicalRows = rows.slice(0, limit).reverse();

    return {
      room,
      data: chronologicalRows.map((row) => this.formatChatMessage(row)),
      hasMore,
    };
  }

  async createMessage(
    senderId: number,
    dto: SendChatMessageDto,
  ): Promise<ChatMessageItem> {
    const room = normalizeChatRoom(dto.room);
    if (room.length > MAX_CHAT_ROOM_LENGTH) {
      throw new BadRequestException(
        `Nama room maksimal ${MAX_CHAT_ROOM_LENGTH} karakter`,
      );
    }

    const trimmedMessage =
      typeof dto.message === 'string' ? dto.message.trim() : '';
    if (trimmedMessage.length === 0) {
      throw new BadRequestException('Pesan chat tidak boleh kosong');
    }

    const replyToId =
      dto.replyToId !== undefined && dto.replyToId !== null
        ? dto.replyToId
        : null;

    if (replyToId !== null) {
      const replyTarget = await this.prisma.globalChatMessage.findFirst({
        where: {
          id: replyToId,
          deletedAt: null,
        },
        select: { id: true, room: true },
      });

      if (!replyTarget) {
        throw new NotFoundException('Pesan yang dibalas tidak ditemukan');
      }

      if (replyTarget.room !== room) {
        throw new BadRequestException(
          'Pesan yang dibalas tidak berada di room yang sama',
        );
      }
    }

    const created = (await this.prisma.globalChatMessage.create({
      data: {
        senderId,
        room,
        message: trimmedMessage,
        replyToId,
      },
      select: CHAT_MESSAGE_SELECT,
    })) as unknown as RawChatMessageRow;

    return this.formatChatMessage(created);
  }

  async deleteMessage(
    messageId: number,
    user: AuthenticatedUser,
  ): Promise<ChatMessageDeletedPayload> {
    const existing = await this.prisma.globalChatMessage.findFirst({
      where: {
        id: messageId,
        deletedAt: null,
      },
      select: {
        id: true,
        uuid: true,
        room: true,
        senderId: true,
      },
    });

    if (!existing) {
      throw new NotFoundException('Pesan chat tidak ditemukan');
    }

    if (existing.senderId !== user.id && user.role !== Role.ADMIN) {
      throw new ForbiddenException(
        'Anda tidak memiliki akses untuk menghapus pesan ini',
      );
    }

    await this.prisma.globalChatMessage.update({
      where: { id: existing.id },
      data: { deletedAt: new Date() },
    });

    return {
      id: existing.id,
      uuid: existing.uuid,
      room: existing.room,
    };
  }

  private formatSender(sender: RawSenderRow): ChatSenderSummary {
    return {
      id: sender.id,
      uuid: sender.uuid,
      username: sender.username,
      role: sender.role,
      profile: sender.profile
        ? {
            fullName: sender.profile.fullName,
            avatarUrl: sender.profile.avatarUrl,
            reputationPoints: sender.profile.reputationPoints,
          }
        : null,
    };
  }

  private formatChatMessage(row: RawChatMessageRow): ChatMessageItem {
    const replyTo: ChatReplyToSummary | null =
      row.replyTo && row.replyTo.deletedAt == null
        ? {
            id: row.replyTo.id,
            uuid: row.replyTo.uuid,
            message: row.replyTo.message,
            sender: this.formatSender(row.replyTo.sender),
          }
        : null;

    return {
      id: row.id,
      uuid: row.uuid,
      room: row.room,
      message: row.message,
      senderId: row.senderId,
      replyToId: row.replyToId,
      createdAt: row.createdAt,
      sender: this.formatSender(row.sender),
      replyTo,
    };
  }
}
