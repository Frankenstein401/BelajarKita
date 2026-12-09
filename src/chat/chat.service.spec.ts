import {
  BadRequestException,
  ForbiddenException,
  NotFoundException,
} from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { AuthenticatedUser } from '../auth/decorators/current-user.decorator.js';
import { Role } from '../generated/prisma/enums.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { ChatService } from './chat.service.js';
import { normalizeChatRoom } from './chat.utils.js';

describe('normalizeChatRoom', () => {
  it('defaults undefined, null, empty, and whitespace-only rooms to GLOBAL', () => {
    expect(normalizeChatRoom(undefined)).toBe('GLOBAL');
    expect(normalizeChatRoom(null)).toBe('GLOBAL');
    expect(normalizeChatRoom('')).toBe('GLOBAL');
    expect(normalizeChatRoom('   \t\n  ')).toBe('GLOBAL');
  });

  it('trims whitespace and preserves case for custom rooms', () => {
    expect(normalizeChatRoom('  utbk-SNBT  ')).toBe('utbk-SNBT');
    expect(normalizeChatRoom('course-12')).toBe('course-12');
  });
});

describe('ChatService', () => {
  let service: ChatService;
  let prisma: {
    globalChatMessage: {
      findMany: any;
      findFirst: any;
      create: any;
      update: any;
    };
  };

  const makeSender = (overrides: Record<string, unknown> = {}) => ({
    id: 1,
    uuid: 'user-uuid-1',
    username: 'budi',
    role: Role.USER,
    profile: {
      fullName: 'Budi Santoso',
      avatarUrl: 'https://example.com/avatar.png',
      reputationPoints: 42,
    },
    ...overrides,
  });

  const makeRow = (id: number, overrides: Record<string, unknown> = {}) => ({
    id,
    uuid: `msg-uuid-${id}`,
    room: 'GLOBAL',
    message: `Pesan ke-${id}`,
    senderId: 1,
    replyToId: null,
    createdAt: new Date(`2026-11-21T00:00:0${id}.000Z`),
    sender: makeSender(),
    replyTo: null,
    ...overrides,
  });

  beforeEach(async () => {
    prisma = {
      globalChatMessage: {
        findMany: vi.fn(),
        findFirst: vi.fn(),
        create: vi.fn(),
        update: vi.fn(),
      },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ChatService,
        {
          provide: PrismaService,
          useValue: prisma,
        },
      ],
    }).compile();

    service = module.get<ChatService>(ChatService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('getMessages', () => {
    it('fetches default GLOBAL room with limit 50 and returns chronological messages with hasMore=false', async () => {
      const row2 = makeRow(2);
      const row1 = makeRow(1);
      prisma.globalChatMessage.findMany.mockResolvedValue([row2, row1]);

      const result = await service.getMessages({});

      expect(prisma.globalChatMessage.findMany).toHaveBeenCalledWith(
        expect.objectContaining({
          where: { room: 'GLOBAL', deletedAt: null },
          orderBy: { id: 'desc' },
          take: 51,
        }),
      );
      expect(result.room).toBe('GLOBAL');
      expect(result.hasMore).toBe(false);
      expect(result.data.map((m) => m.id)).toEqual([1, 2]);
    });

    it('normalizes custom room, applies beforeId cursor, computes hasMore=true, and reverses slice', async () => {
      const row12 = makeRow(12, { room: 'UTBK-2026' });
      const row11 = makeRow(11, { room: 'UTBK-2026' });
      const row10 = makeRow(10, { room: 'UTBK-2026' });
      prisma.globalChatMessage.findMany.mockResolvedValue([row12, row11, row10]);

      const result = await service.getMessages({
        room: '  UTBK-2026  ',
        limit: 2,
        beforeId: 15,
      });

      expect(prisma.globalChatMessage.findMany).toHaveBeenCalledWith(
        expect.objectContaining({
          where: { room: 'UTBK-2026', deletedAt: null, id: { lt: 15 } },
          orderBy: { id: 'desc' },
          take: 3,
        }),
      );
      expect(result.room).toBe('UTBK-2026');
      expect(result.hasMore).toBe(true);
      expect(result.data.map((m) => m.id)).toEqual([11, 12]);
    });

    it('returns hasMore=false when returned rows count equals limit exactly', async () => {
      const row20 = makeRow(20);
      const row19 = makeRow(19);
      prisma.globalChatMessage.findMany.mockResolvedValue([row20, row19]);

      const result = await service.getMessages({ room: 'GLOBAL', limit: 2 });

      expect(prisma.globalChatMessage.findMany).toHaveBeenCalledWith(
        expect.objectContaining({
          where: { room: 'GLOBAL', deletedAt: null },
          orderBy: { id: 'desc' },
          take: 3,
        }),
      );
      expect(result.hasMore).toBe(false);
      expect(result.data.map((m) => m.id)).toEqual([19, 20]);
    });

    it('returns replyTo: null when referenced reply target was soft-deleted and handles profile: null', async () => {
      const row = makeRow(5, {
        replyToId: 4,
        sender: makeSender({ profile: null }),
        replyTo: {
          id: 4,
          uuid: 'msg-uuid-4',
          message: 'Pesan terhapus',
          deletedAt: new Date('2026-11-21T01:00:00.000Z'),
          sender: makeSender({ id: 2, username: 'ani' }),
        },
      });
      prisma.globalChatMessage.findMany.mockResolvedValue([row]);

      const result = await service.getMessages({ room: 'GLOBAL', limit: 10 });

      expect(result.data).toHaveLength(1);
      expect(result.data[0]?.sender.profile).toBeNull();
      expect(result.data[0]?.replyToId).toBe(4);
      expect(result.data[0]?.replyTo).toBeNull();
    });

    it('formats active replyTo snippet when reply target is not deleted', async () => {
      const row = makeRow(6, {
        replyToId: 3,
        replyTo: {
          id: 3,
          uuid: 'msg-uuid-3',
          message: 'Pesan asli',
          deletedAt: null,
          sender: makeSender({ id: 2, uuid: 'user-uuid-2', username: 'ani' }),
        },
      });
      prisma.globalChatMessage.findMany.mockResolvedValue([row]);

      const result = await service.getMessages({});

      expect(result.data[0]?.replyTo).toEqual({
        id: 3,
        uuid: 'msg-uuid-3',
        message: 'Pesan asli',
        sender: {
          id: 2,
          uuid: 'user-uuid-2',
          username: 'ani',
          role: Role.USER,
          profile: {
            fullName: 'Budi Santoso',
            avatarUrl: 'https://example.com/avatar.png',
            reputationPoints: 42,
          },
        },
      });
    });
  });

  describe('createMessage', () => {
    it('creates a message in default GLOBAL room with trimmed message text', async () => {
      const createdRow = makeRow(1, { message: 'Halo dunia' });
      prisma.globalChatMessage.create.mockResolvedValue(createdRow);

      const result = await service.createMessage(1, {
        room: '   ',
        message: '  Halo dunia  ',
      });

      expect(prisma.globalChatMessage.findFirst).not.toHaveBeenCalled();
      expect(prisma.globalChatMessage.create).toHaveBeenCalledWith(
        expect.objectContaining({
          data: {
            senderId: 1,
            room: 'GLOBAL',
            message: 'Halo dunia',
            replyToId: null,
          },
        }),
      );
      expect(result.id).toBe(1);
      expect(result.room).toBe('GLOBAL');
      expect(result.message).toBe('Halo dunia');
      expect(result.replyTo).toBeNull();
    });

    it('validates active replyToId and formats replyTo snippet on creation', async () => {
      prisma.globalChatMessage.findFirst.mockResolvedValue({
        id: 10,
        room: 'UTBK',
      });
      prisma.globalChatMessage.create.mockResolvedValue(
        makeRow(11, {
          room: 'UTBK',
          replyToId: 10,
          replyTo: {
            id: 10,
            uuid: 'msg-uuid-10',
            message: 'Soal nomor 5 susah',
            deletedAt: null,
            sender: makeSender({ id: 2, uuid: 'u2', username: 'siti' }),
          },
        }),
      );

      const result = await service.createMessage(1, {
        room: ' UTBK ',
        message: 'Ini pembahasannya',
        replyToId: 10,
      });

      expect(prisma.globalChatMessage.findFirst).toHaveBeenCalledWith({
        where: { id: 10, deletedAt: null },
        select: { id: true, room: true },
      });
      expect(result.room).toBe('UTBK');
      expect(result.replyToId).toBe(10);
      expect(result.replyTo?.message).toBe('Soal nomor 5 susah');
    });

    it('handles replyToId: null without querying reply target', async () => {
      prisma.globalChatMessage.create.mockResolvedValue(makeRow(12));

      await service.createMessage(1, {
        message: 'Tes null reply',
        replyToId: null,
      });

      expect(prisma.globalChatMessage.findFirst).not.toHaveBeenCalled();
    });

    it('throws BadRequestException when message is empty or whitespace only', async () => {
      await expect(
        service.createMessage(1, { message: '   ' }),
      ).rejects.toThrow(new BadRequestException('Pesan chat tidak boleh kosong'));
    });

    it('throws BadRequestException when normalized room exceeds 191 characters', async () => {
      await expect(
        service.createMessage(1, { room: 'a'.repeat(192), message: 'Halo' }),
      ).rejects.toThrow(BadRequestException);
    });

    it('accepts room name of exactly 191 characters', async () => {
      const maxRoom = 'a'.repeat(191);
      prisma.globalChatMessage.create.mockResolvedValue(
        makeRow(13, { room: maxRoom, message: 'Batas 191' }),
      );

      const result = await service.createMessage(1, {
        room: maxRoom,
        message: 'Batas 191',
      });

      expect(prisma.globalChatMessage.create).toHaveBeenCalledWith(
        expect.objectContaining({
          data: {
            senderId: 1,
            room: maxRoom,
            message: 'Batas 191',
            replyToId: null,
          },
        }),
      );
      expect(result.room).toBe(maxRoom);
    });

    it('throws NotFoundException when replyToId does not exist or is soft-deleted', async () => {
      prisma.globalChatMessage.findFirst.mockResolvedValue(null);

      await expect(
        service.createMessage(1, { message: 'Balasan', replyToId: 999 }),
      ).rejects.toThrow(
        new NotFoundException('Pesan yang dibalas tidak ditemukan'),
      );
    });

    it('throws BadRequestException when replyToId belongs to a different room', async () => {
      prisma.globalChatMessage.findFirst.mockResolvedValue({
        id: 55,
        room: 'private-vip-room',
      });

      await expect(
        service.createMessage(1, {
          room: 'GLOBAL',
          message: 'Mencoba intip pesan room lain',
          replyToId: 55,
        }),
      ).rejects.toThrow(
        new BadRequestException(
          'Pesan yang dibalas tidak berada di room yang sama',
        ),
      );
      expect(prisma.globalChatMessage.create).not.toHaveBeenCalled();
    });
  });

  describe('deleteMessage', () => {
    const ownerUser: AuthenticatedUser = {
      id: 1,
      uuid: 'u1',
      username: 'budi',
      role: Role.USER,
    };

    const otherUser: AuthenticatedUser = {
      id: 2,
      uuid: 'u2',
      username: 'ani',
      role: Role.USER,
    };

    const adminUser: AuthenticatedUser = {
      id: 99,
      uuid: 'admin-uuid',
      username: 'admin',
      role: Role.ADMIN,
    };

    it('allows message owner to soft-delete their message', async () => {
      prisma.globalChatMessage.findFirst.mockResolvedValue({
        id: 7,
        uuid: 'msg-uuid-7',
        room: 'GLOBAL',
        senderId: 1,
      });
      prisma.globalChatMessage.update.mockResolvedValue({});

      const result = await service.deleteMessage(7, ownerUser);

      expect(prisma.globalChatMessage.findFirst).toHaveBeenCalledWith({
        where: { id: 7, deletedAt: null },
        select: {
          id: true,
          uuid: true,
          room: true,
          senderId: true,
        },
      });
      expect(prisma.globalChatMessage.update).toHaveBeenCalledWith({
        where: { id: 7 },
        data: { deletedAt: expect.any(Date) },
      });
      expect(result).toEqual({
        id: 7,
        uuid: 'msg-uuid-7',
        room: 'GLOBAL',
      });
    });

    it('allows ADMIN to soft-delete any user message', async () => {
      prisma.globalChatMessage.findFirst.mockResolvedValue({
        id: 8,
        uuid: 'msg-uuid-8',
        room: 'UTBK',
        senderId: 1,
      });
      prisma.globalChatMessage.update.mockResolvedValue({});

      const result = await service.deleteMessage(8, adminUser);

      expect(result).toEqual({
        id: 8,
        uuid: 'msg-uuid-8',
        room: 'UTBK',
      });
    });

    it('throws NotFoundException when message does not exist or is already deleted', async () => {
      prisma.globalChatMessage.findFirst.mockResolvedValue(null);

      await expect(service.deleteMessage(404, ownerUser)).rejects.toThrow(
        new NotFoundException('Pesan chat tidak ditemukan'),
      );
    });

    it('throws ForbiddenException when non-owner non-ADMIN tries to delete message', async () => {
      prisma.globalChatMessage.findFirst.mockResolvedValue({
        id: 7,
        uuid: 'msg-uuid-7',
        room: 'GLOBAL',
        senderId: 1,
      });

      await expect(service.deleteMessage(7, otherUser)).rejects.toThrow(
        new ForbiddenException(
          'Anda tidak memiliki akses untuk menghapus pesan ini',
        ),
      );
      expect(prisma.globalChatMessage.update).not.toHaveBeenCalled();
    });
  });
});
