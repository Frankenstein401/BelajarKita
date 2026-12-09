import {
  BadRequestException,
  ForbiddenException,
  NotFoundException,
} from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { AuthenticatedUser } from '../auth/decorators/current-user.decorator.js';
import {
  DiscussionCategory,
  NotificationType,
  QuestionType,
  Role,
} from '../generated/prisma/enums.js';
import { NotificationService } from '../notification/notification.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { UserService } from '../user/user.service.js';
import { WalletService } from '../wallet/wallet.service.js';
import { DiscussionService } from './discussion.service.js';

describe('DiscussionService', () => {
  let service: DiscussionService;
  let mockTx: {
    $queryRaw: any;
    discussionThread: {
      create: any;
      updateMany: any;
    };
    discussionReply: {
      create: any;
      update: any;
    };
    discussionVote: {
      findUnique: any;
      create: any;
      deleteMany: any;
    };
  };
  let mockPrisma: {
    discussionThread: {
      findMany: any;
      count: any;
      findUnique: any;
      findFirst: any;
      updateMany: any;
    };
    discussionReply: {
      findUnique: any;
    };
    discussionVote: {
      findUnique: any;
    };
    tryoutQuestion: {
      findUnique: any;
    };
    lessonMaterial: {
      findUnique: any;
    };
    $transaction: any;
  };
  let mockWalletService: {
    getWallet: any;
    lockCoin: any;
    unlockCoin: any;
    transferLockedCoin: any;
  };
  let mockUserService: {
    addReputation: any;
  };
  let mockNotificationService: {
    sendNotification: any;
  };

  beforeEach(async () => {
    mockTx = {
      $queryRaw: vi.fn().mockResolvedValue([{ id: 1 }]),
      discussionThread: {
        create: vi.fn(),
        updateMany: vi.fn(),
      },
      discussionReply: {
        create: vi.fn(),
        update: vi.fn(),
      },
      discussionVote: {
        findUnique: vi.fn(),
        create: vi.fn(),
        deleteMany: vi.fn(),
      },
    };

    mockPrisma = {
      discussionThread: {
        findMany: vi.fn(),
        count: vi.fn(),
        findUnique: vi.fn(),
        findFirst: vi.fn(),
        updateMany: vi.fn(),
      },
      discussionReply: {
        findUnique: vi.fn(),
      },
      discussionVote: {
        findUnique: vi.fn(),
      },
      tryoutQuestion: {
        findUnique: vi.fn(),
      },
      lessonMaterial: {
        findUnique: vi.fn(),
      },
      $transaction: vi.fn(async (callback: (tx: typeof mockTx) => unknown) => {
        return callback(mockTx);
      }),
    };

    mockWalletService = {
      getWallet: vi.fn(),
      lockCoin: vi.fn(),
      unlockCoin: vi.fn(),
      transferLockedCoin: vi.fn(),
    };

    mockUserService = {
      addReputation: vi.fn(),
    };

    mockNotificationService = {
      sendNotification: vi.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        DiscussionService,
        { provide: PrismaService, useValue: mockPrisma },
        { provide: WalletService, useValue: mockWalletService },
        { provide: UserService, useValue: mockUserService },
        { provide: NotificationService, useValue: mockNotificationService },
      ],
    }).compile();

    service = module.get<DiscussionService>(DiscussionService);
  });

  describe('findAll', () => {
    it('uses default pagination (page=1, limit=20) and filters deletedAt: null', async () => {
      const threads = [{ id: 1, title: 'Tanya soal', _count: { replies: 2 } }];
      mockPrisma.discussionThread.findMany.mockResolvedValue(threads);
      mockPrisma.discussionThread.count.mockResolvedValue(1);

      const result = await service.findAll();

      expect(mockPrisma.discussionThread.findMany).toHaveBeenCalledWith(
        expect.objectContaining({
          where: { deletedAt: null },
          skip: 0,
          take: 20,
          orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
          select: expect.objectContaining({
            _count: {
              select: {
                replies: {
                  where: { deletedAt: null },
                },
              },
            },
          }),
        }),
      );
      expect(result).toEqual({
        data: threads,
        total: 1,
        page: 1,
        limit: 20,
        totalPages: 1,
      });
    });

    it('applies category, tryoutQuestionId, lessonId, isResolved, search filters and clamps limit to 100', async () => {
      mockPrisma.discussionThread.findMany.mockResolvedValue([]);
      mockPrisma.discussionThread.count.mockResolvedValue(250);

      const result = await service.findAll({
        category: DiscussionCategory.TRYOUT_QUESTION,
        tryoutQuestionId: 12,
        lessonId: 3,
        isResolved: false,
        search: 'integral',
        page: 2,
        limit: 500,
      });

      expect(mockPrisma.discussionThread.findMany).toHaveBeenCalledWith(
        expect.objectContaining({
          where: {
            deletedAt: null,
            category: DiscussionCategory.TRYOUT_QUESTION,
            tryoutQuestionId: 12,
            lessonId: 3,
            isResolved: false,
            OR: [
              { title: { contains: 'integral', mode: 'insensitive' } },
              { content: { contains: 'integral', mode: 'insensitive' } },
            ],
          },
          skip: 100,
          take: 100,
        }),
      );
      expect(result).toEqual({
        data: [],
        total: 250,
        page: 2,
        limit: 100,
        totalPages: 3,
      });
    });

    it('escapes SQL LIKE wildcard characters (%, _, \\) in search query', async () => {
      mockPrisma.discussionThread.findMany.mockResolvedValue([]);
      mockPrisma.discussionThread.count.mockResolvedValue(0);

      await service.findAll({ search: '100%_\\test' });

      expect(mockPrisma.discussionThread.findMany).toHaveBeenCalledWith(
        expect.objectContaining({
          where: {
            deletedAt: null,
            OR: [
              { title: { contains: '100\\%\\_\\\\test', mode: 'insensitive' } },
              { content: { contains: '100\\%\\_\\\\test', mode: 'insensitive' } },
            ],
          },
        }),
      );
    });
  });

  describe('findOne', () => {
    it('throws NotFoundException when updateMany affects 0 rows (missing or soft-deleted)', async () => {
      mockPrisma.discussionThread.updateMany.mockResolvedValue({ count: 0 });

      await expect(service.findOne(999)).rejects.toThrow(
        new NotFoundException('Diskusi tidak ditemukan'),
      );
      expect(mockPrisma.discussionThread.findFirst).not.toHaveBeenCalled();
    });

    it('throws NotFoundException when findFirst returns null after concurrent delete', async () => {
      mockPrisma.discussionThread.updateMany.mockResolvedValue({ count: 1 });
      mockPrisma.discussionThread.findFirst.mockResolvedValue(null);

      await expect(service.findOne(10)).rejects.toThrow(
        new NotFoundException('Diskusi tidak ditemukan'),
      );
    });

    it('increments viewCount, strips deletedAt from linked entities, and builds chronological nested reply tree promoting orphaned replies', async () => {
      const now = new Date('2026-11-21T04:00:00Z');
      mockPrisma.discussionThread.updateMany.mockResolvedValue({ count: 1 });
      mockPrisma.discussionThread.findFirst.mockResolvedValue({
        id: 1,
        uuid: 'thread-uuid-1',
        authorId: 10,
        title: 'Soal Turunan',
        content: 'Mohon bantuannya',
        category: DiscussionCategory.TRYOUT_QUESTION,
        tryoutQuestionId: 7,
        lessonId: null,
        bountyCoins: 50,
        isResolved: false,
        bestReplyId: null,
        viewCount: 6,
        createdAt: now,
        updatedAt: now,
        author: {
          id: 10,
          uuid: 'u-10',
          username: 'andi',
          profile: {
            fullName: 'Andi',
            avatarUrl: null,
            reputationPoints: 5,
          },
        },
        tryoutQuestion: {
          id: 7,
          uuid: 'q-7',
          subtestId: 2,
          questionText: 'Berapakah turunan x^2?',
          imageUrl: null,
          questionType: QuestionType.MULTIPLE_CHOICE,
          deletedAt: null,
        },
        lesson: null,
        replies: [
          {
            id: 101,
            uuid: 'r-101',
            threadId: 1,
            authorId: 20,
            parentReplyId: null,
            content: 'Root reply',
            isBestAnswer: false,
            upvoteCount: 2,
            createdAt: new Date('2026-11-21T04:01:00Z'),
            updatedAt: new Date('2026-11-21T04:01:00Z'),
            author: {
              id: 20,
              uuid: 'u-20',
              username: 'budi',
              profile: { fullName: 'Budi', avatarUrl: null, reputationPoints: 10 },
            },
          },
          {
            id: 102,
            uuid: 'r-102',
            threadId: 1,
            authorId: 10,
            parentReplyId: 101,
            content: 'Child of 101',
            isBestAnswer: false,
            upvoteCount: 0,
            createdAt: new Date('2026-11-21T04:02:00Z'),
            updatedAt: new Date('2026-11-21T04:02:00Z'),
            author: {
              id: 10,
              uuid: 'u-10',
              username: 'andi',
              profile: { fullName: 'Andi', avatarUrl: null, reputationPoints: 5 },
            },
          },
          {
            id: 103,
            uuid: 'r-103',
            threadId: 1,
            authorId: 30,
            parentReplyId: 999, // Parent 999 was soft-deleted
            content: 'Orphaned child promoted to root',
            isBestAnswer: false,
            upvoteCount: 1,
            createdAt: new Date('2026-11-21T04:03:00Z'),
            updatedAt: new Date('2026-11-21T04:03:00Z'),
            author: {
              id: 30,
              uuid: 'u-30',
              username: 'citra',
              profile: { fullName: 'Citra', avatarUrl: null, reputationPoints: 3 },
            },
          },
        ],
      });

      const result = await service.findOne(1);

      expect(mockPrisma.discussionThread.updateMany).toHaveBeenCalledWith({
        where: { id: 1, deletedAt: null },
        data: { viewCount: { increment: 1 } },
      });
      expect(result.tryoutQuestion).toEqual({
        id: 7,
        uuid: 'q-7',
        subtestId: 2,
        questionText: 'Berapakah turunan x^2?',
        imageUrl: null,
        questionType: QuestionType.MULTIPLE_CHOICE,
      });
      expect(result.lesson).toBeNull();
      expect(result.replies).toHaveLength(2);
      expect(result.replies[0].id).toBe(101);
      expect(result.replies[0].childReplies).toHaveLength(1);
      expect(result.replies[0].childReplies[0].id).toBe(102);
      expect(result.replies[1].id).toBe(103);
      expect(result.replies[1].childReplies).toEqual([]);
    });

    it('maps soft-deleted linked lesson or tryoutQuestion to null', async () => {
      mockPrisma.discussionThread.updateMany.mockResolvedValue({ count: 1 });
      mockPrisma.discussionThread.findFirst.mockResolvedValue({
        id: 2,
        uuid: 't-2',
        authorId: 10,
        title: 'Materi',
        content: 'Isi',
        category: DiscussionCategory.COURSE_LESSON,
        tryoutQuestionId: null,
        lessonId: 5,
        bountyCoins: 0,
        isResolved: false,
        bestReplyId: null,
        viewCount: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
        author: { id: 10, uuid: 'u-10', username: 'andi', profile: null },
        tryoutQuestion: null,
        lesson: {
          id: 5,
          uuid: 'l-5',
          moduleId: 1,
          title: 'Deleted Lesson',
          slug: 'deleted',
          estimatedReadMinutes: 5,
          isPreviewFree: false,
          deletedAt: new Date(),
        },
        replies: [],
      });

      const result = await service.findOne(2);

      expect(result.lesson).toBeNull();
    });
  });

  describe('create', () => {
    it('creates a GENERAL thread without bounty without locking coins', async () => {
      const created = { id: 1, title: 'Umum', bountyCoins: 0 };
      mockTx.discussionThread.create.mockResolvedValue(created);

      const result = await service.create(10, {
        title: 'Umum',
        content: 'Tanya jadwal UTBK',
      });

      expect(mockWalletService.lockCoin).not.toHaveBeenCalled();
      expect(mockTx.discussionThread.create).toHaveBeenCalledWith(
        expect.objectContaining({
          data: {
            authorId: 10,
            title: 'Umum',
            content: 'Tanya jadwal UTBK',
            category: DiscussionCategory.GENERAL,
            tryoutQuestionId: null,
            lessonId: null,
            bountyCoins: 0,
          },
        }),
      );
      expect(result).toEqual(created);
    });

    it('locks bountyCoins BEFORE creating thread using the same transaction client', async () => {
      const callOrder: string[] = [];
      mockPrisma.tryoutQuestion.findUnique.mockResolvedValue({
        id: 7,
        deletedAt: null,
      });
      mockWalletService.lockCoin.mockImplementation(() => {
        callOrder.push('lockCoin');
        return Promise.resolve({ id: 1 });
      });
      mockTx.discussionThread.create.mockImplementation(() => {
        callOrder.push('createThread');
        return Promise.resolve({ id: 99, bountyCoins: 50 });
      });

      const result = await service.create(10, {
        title: 'Soal sulit',
        content: 'Bantu jelaskan',
        category: DiscussionCategory.TRYOUT_QUESTION,
        tryoutQuestionId: 7,
        bountyCoins: 50,
      });

      expect(callOrder).toEqual(['lockCoin', 'createThread']);
      expect(mockWalletService.lockCoin).toHaveBeenCalledWith(10, 50, mockTx);
      expect(result).toEqual({ id: 99, bountyCoins: 50 });
    });

    it('creates COURSE_LESSON thread when lesson exists and is not soft-deleted', async () => {
      mockPrisma.lessonMaterial.findUnique.mockResolvedValue({
        id: 4,
        deletedAt: null,
      });
      mockTx.discussionThread.create.mockResolvedValue({ id: 12 });

      const result = await service.create(10, {
        title: 'Materi Limit',
        content: 'Apa arti limit tak hingga?',
        category: DiscussionCategory.COURSE_LESSON,
        lessonId: 4,
      });

      expect(mockPrisma.lessonMaterial.findUnique).toHaveBeenCalledWith({
        where: { id: 4 },
        select: { id: true, deletedAt: true },
      });
      expect(result).toEqual({ id: 12 });
    });

    it('rejects all invalid category/link combinations with 400 BadRequestException', async () => {
      await expect(
        service.create(10, {
          title: 'A',
          content: 'B',
          category: DiscussionCategory.TRYOUT_QUESTION,
          tryoutQuestionId: 1,
          lessonId: 2,
        }),
      ).rejects.toThrow(
        new BadRequestException(
          'Diskusi hanya dapat ditautkan ke satu sumber (soal tryout atau materi)',
        ),
      );

      await expect(
        service.create(10, {
          title: 'A',
          content: 'B',
          category: DiscussionCategory.GENERAL,
          tryoutQuestionId: 1,
        }),
      ).rejects.toThrow(
        new BadRequestException(
          'Kategori GENERAL tidak dapat ditautkan ke soal tryout atau materi pelajaran',
        ),
      );

      await expect(
        service.create(10, {
          title: 'A',
          content: 'B',
          category: DiscussionCategory.GENERAL,
          lessonId: 2,
        }),
      ).rejects.toThrow(
        new BadRequestException(
          'Kategori GENERAL tidak dapat ditautkan ke soal tryout atau materi pelajaran',
        ),
      );

      await expect(
        service.create(10, {
          title: 'A',
          content: 'B',
          category: DiscussionCategory.TRYOUT_QUESTION,
          lessonId: 2,
        }),
      ).rejects.toThrow(
        new BadRequestException(
          'Kategori TRYOUT_QUESTION tidak dapat ditautkan ke materi pelajaran',
        ),
      );

      await expect(
        service.create(10, {
          title: 'A',
          content: 'B',
          category: DiscussionCategory.TRYOUT_QUESTION,
        }),
      ).rejects.toThrow(
        new BadRequestException(
          'tryoutQuestionId wajib diisi untuk kategori TRYOUT_QUESTION',
        ),
      );

      await expect(
        service.create(10, {
          title: 'A',
          content: 'B',
          category: DiscussionCategory.COURSE_LESSON,
          tryoutQuestionId: 1,
        }),
      ).rejects.toThrow(
        new BadRequestException(
          'Kategori COURSE_LESSON tidak dapat ditautkan ke soal tryout',
        ),
      );

      await expect(
        service.create(10, {
          title: 'A',
          content: 'B',
          category: DiscussionCategory.COURSE_LESSON,
        }),
      ).rejects.toThrow(
        new BadRequestException(
          'lessonId wajib diisi untuk kategori COURSE_LESSON',
        ),
      );
    });

    it('throws 404 NotFoundException when linked tryoutQuestion or lessonMaterial is missing or soft-deleted', async () => {
      mockPrisma.tryoutQuestion.findUnique.mockResolvedValue({
        id: 7,
        deletedAt: new Date(),
      });

      await expect(
        service.create(10, {
          title: 'Soal',
          content: 'Isi',
          category: DiscussionCategory.TRYOUT_QUESTION,
          tryoutQuestionId: 7,
        }),
      ).rejects.toThrow(new NotFoundException('Soal tryout tidak ditemukan'));

      mockPrisma.lessonMaterial.findUnique.mockResolvedValue(null);

      await expect(
        service.create(10, {
          title: 'Materi',
          content: 'Isi',
          category: DiscussionCategory.COURSE_LESSON,
          lessonId: 99,
        }),
      ).rejects.toThrow(
        new NotFoundException('Materi pelajaran tidak ditemukan'),
      );

      expect(mockPrisma.$transaction).not.toHaveBeenCalled();
    });

    it('propagates insufficient balance error from WalletService.lockCoin and skips thread create', async () => {
      mockWalletService.lockCoin.mockRejectedValue(
        new BadRequestException('Saldo koin tidak mencukupi untuk dikunci'),
      );

      await expect(
        service.create(10, {
          title: 'Bounty',
          content: 'Isi',
          bountyCoins: 1000,
        }),
      ).rejects.toThrow(
        new BadRequestException('Saldo koin tidak mencukupi untuk dikunci'),
      );
      expect(mockTx.discussionThread.create).not.toHaveBeenCalled();
    });
  });

  describe('createReply', () => {
    it('throws 404 if thread is missing or soft-deleted', async () => {
      mockPrisma.discussionThread.findUnique.mockResolvedValue({
        id: 1,
        authorId: 10,
        title: 'Deleted',
        deletedAt: new Date(),
      });

      await expect(
        service.createReply(20, 1, { content: 'Balas' }),
      ).rejects.toThrow(new NotFoundException('Diskusi tidak ditemukan'));
    });

    it('validates parentReplyId exists and belongs to the same thread', async () => {
      mockPrisma.discussionThread.findUnique.mockResolvedValue({
        id: 1,
        authorId: 10,
        title: 'Thread 1',
        deletedAt: null,
      });
      mockPrisma.discussionReply.findUnique.mockResolvedValue(null);

      await expect(
        service.createReply(20, 1, { content: 'Balas', parentReplyId: 50 }),
      ).rejects.toThrow(
        new NotFoundException('Balasan induk tidak ditemukan'),
      );

      mockPrisma.discussionReply.findUnique.mockResolvedValue({
        id: 50,
        threadId: 999,
        deletedAt: null,
      });

      await expect(
        service.createReply(20, 1, { content: 'Balas', parentReplyId: 50 }),
      ).rejects.toThrow(
        new BadRequestException(
          'Balasan induk tidak berasal dari diskusi ini',
        ),
      );

      mockPrisma.discussionReply.findUnique.mockResolvedValue({
        id: 51,
        threadId: 1,
        deletedAt: new Date(),
      });

      await expect(
        service.createReply(20, 1, { content: 'Balas', parentReplyId: 51 }),
      ).rejects.toThrow(
        new NotFoundException('Balasan induk tidak ditemukan'),
      );
    });

    it('creates reply and sends DISCUSSION notification in the same tx when replier !== thread author', async () => {
      mockPrisma.discussionThread.findUnique.mockResolvedValue({
        id: 5,
        authorId: 10,
        title: 'Diskusi Fisika',
        deletedAt: null,
      });
      mockPrisma.discussionReply.findUnique.mockResolvedValue({
        id: 2,
        threadId: 5,
        deletedAt: null,
      });
      const createdReply = { id: 30, threadId: 5, content: 'Ini jawabannya' };
      mockTx.discussionReply.create.mockResolvedValue(createdReply);

      const result = await service.createReply(20, 5, {
        content: 'Ini jawabannya',
        parentReplyId: 2,
      });

      expect(mockTx.discussionReply.create).toHaveBeenCalledWith(
        expect.objectContaining({
          data: {
            threadId: 5,
            authorId: 20,
            parentReplyId: 2,
            content: 'Ini jawabannya',
          },
        }),
      );
      expect(mockNotificationService.sendNotification).toHaveBeenCalledWith(
        {
          recipientId: 10,
          title: 'Balasan Baru di Diskusi Anda',
          message: 'Seseorang membalas diskusi "Diskusi Fisika"',
          notificationType: NotificationType.DISCUSSION,
          targetUrl: '/discussions/5',
        },
        mockTx,
      );
      expect(result).toEqual(createdReply);
    });

    it('does NOT send notification when thread author replies to own thread', async () => {
      mockPrisma.discussionThread.findUnique.mockResolvedValue({
        id: 5,
        authorId: 10,
        title: 'Diskusi Fisika',
        deletedAt: null,
      });
      mockTx.discussionReply.create.mockResolvedValue({ id: 31 });

      await service.createReply(10, 5, { content: 'Tambahan info' });

      expect(mockNotificationService.sendNotification).not.toHaveBeenCalled();
    });

    it('propagates sendNotification failure inside tx so reply creation rolls back atomically', async () => {
      mockPrisma.discussionThread.findUnique.mockResolvedValue({
        id: 5,
        authorId: 10,
        title: 'Diskusi Fisika',
        deletedAt: null,
      });
      mockTx.discussionReply.create.mockResolvedValue({ id: 32, threadId: 5 });
      mockNotificationService.sendNotification.mockRejectedValueOnce(
        new Error('Notif DB failure'),
      );

      await expect(
        service.createReply(20, 5, { content: 'Reply memicu rollback' }),
      ).rejects.toThrow('Notif DB failure');
    });
  });

  describe('toggleVote', () => {
    it('throws 404 when reply or parent thread is missing or soft-deleted', async () => {
      mockPrisma.discussionReply.findUnique.mockResolvedValue(null);

      await expect(service.toggleVote(20, 1)).rejects.toThrow(
        new NotFoundException('Balasan diskusi tidak ditemukan'),
      );

      mockPrisma.discussionReply.findUnique.mockResolvedValue({
        id: 1,
        authorId: 10,
        deletedAt: null,
        thread: { id: 5, deletedAt: new Date() },
      });

      await expect(service.toggleVote(20, 1)).rejects.toThrow(
        new NotFoundException('Balasan diskusi tidak ditemukan'),
      );
    });

    it('forbids self-voting on own reply', async () => {
      mockPrisma.discussionReply.findUnique.mockResolvedValue({
        id: 1,
        authorId: 20,
        deletedAt: null,
        thread: { id: 5, deletedAt: null },
      });

      await expect(service.toggleVote(20, 1)).rejects.toThrow(
        new BadRequestException(
          'Tidak dapat memberikan vote pada balasan sendiri',
        ),
      );
    });

    it('creates vote, increments upvoteCount, and adds +1 reputation in tx', async () => {
      mockPrisma.discussionReply.findUnique.mockResolvedValue({
        id: 1,
        authorId: 10,
        deletedAt: null,
        thread: { id: 5, deletedAt: null },
      });
      mockTx.discussionVote.findUnique.mockResolvedValue(null);
      mockTx.discussionVote.create.mockResolvedValue({ id: 100 });
      mockTx.discussionReply.update.mockResolvedValue({ upvoteCount: 1 });

      const result = await service.toggleVote(20, 1);

      expect(mockTx.discussionVote.create).toHaveBeenCalledWith({
        data: { replyId: 1, userId: 20 },
      });
      expect(mockTx.discussionReply.update).toHaveBeenCalledWith({
        where: { id: 1 },
        data: { upvoteCount: { increment: 1 } },
        select: { upvoteCount: true },
      });
      expect(mockUserService.addReputation).toHaveBeenCalledWith(10, 1, mockTx);
      expect(result).toEqual({ voted: true, upvoteCount: 1 });
    });

    it('deletes existing vote via atomic CAS, decrements upvoteCount, and adds -1 reputation in tx', async () => {
      mockPrisma.discussionReply.findUnique.mockResolvedValue({
        id: 1,
        authorId: 10,
        deletedAt: null,
        thread: { id: 5, deletedAt: null },
      });
      mockTx.discussionVote.findUnique.mockResolvedValue({ id: 42 });
      mockTx.discussionVote.deleteMany.mockResolvedValue({ count: 1 });
      mockTx.discussionReply.update.mockResolvedValue({ upvoteCount: 0 });

      const result = await service.toggleVote(20, 1);

      expect(mockTx.discussionVote.deleteMany).toHaveBeenCalledWith({
        where: { id: 42 },
      });
      expect(mockTx.discussionReply.update).toHaveBeenCalledWith({
        where: { id: 1 },
        data: { upvoteCount: { decrement: 1 } },
        select: { upvoteCount: true },
      });
      expect(mockUserService.addReputation).toHaveBeenCalledWith(
        10,
        -1,
        mockTx,
      );
      expect(result).toEqual({ voted: false, upvoteCount: 0 });
    });

    it('handles concurrent unvote CAS loss (deleteMany count === 0) without double decrement', async () => {
      mockPrisma.discussionReply.findUnique
        .mockResolvedValueOnce({
          id: 1,
          authorId: 10,
          deletedAt: null,
          thread: { id: 5, deletedAt: null },
        })
        .mockResolvedValueOnce({ upvoteCount: 0 });
      mockTx.discussionVote.findUnique.mockResolvedValue({ id: 42 });
      mockTx.discussionVote.deleteMany.mockResolvedValue({ count: 0 });
      mockPrisma.discussionVote.findUnique.mockResolvedValue(null);

      const result = await service.toggleVote(20, 1);

      expect(mockTx.discussionReply.update).not.toHaveBeenCalled();
      expect(mockUserService.addReputation).not.toHaveBeenCalled();
      expect(result).toEqual({ voted: false, upvoteCount: 0 });
    });

    it('handles concurrent P2002 unique constraint race outside tx without double increment', async () => {
      mockPrisma.discussionReply.findUnique
        .mockResolvedValueOnce({
          id: 1,
          authorId: 10,
          deletedAt: null,
          thread: { id: 5, deletedAt: null },
        })
        .mockResolvedValueOnce({ upvoteCount: 1 });
      mockTx.discussionVote.findUnique.mockResolvedValue(null);
      mockTx.discussionVote.create.mockRejectedValue(
        Object.assign(new Error('Unique constraint failed'), { code: 'P2002' }),
      );
      mockPrisma.discussionVote.findUnique.mockResolvedValue({ id: 55 });

      const result = await service.toggleVote(20, 1);

      expect(mockTx.discussionReply.update).not.toHaveBeenCalled();
      expect(mockUserService.addReputation).not.toHaveBeenCalled();
      expect(result).toEqual({ voted: true, upvoteCount: 1 });
    });

    it('retries on P2034 / deadlock error and succeeds on subsequent attempt', async () => {
      mockPrisma.discussionReply.findUnique.mockResolvedValue({
        id: 1,
        authorId: 10,
        deletedAt: null,
        thread: { id: 5, deletedAt: null },
      });
      mockTx.discussionVote.findUnique.mockResolvedValue(null);
      mockTx.discussionVote.create
        .mockRejectedValueOnce(
          Object.assign(new Error('Deadlock found'), { code: 'P2034' }),
        )
        .mockResolvedValueOnce({ id: 101 });
      mockTx.discussionReply.update.mockResolvedValue({ upvoteCount: 2 });

      const result = await service.toggleVote(20, 1);

      expect(mockPrisma.$transaction).toHaveBeenCalledTimes(2);
      expect(result).toEqual({ voted: true, upvoteCount: 2 });
    });

    it('acquires FOR UPDATE X-lock via $queryRaw BEFORE reading or mutating discussionVote', async () => {
      const callOrder: string[] = [];
      mockPrisma.discussionReply.findUnique.mockResolvedValue({
        id: 1,
        authorId: 10,
        deletedAt: null,
        thread: { id: 5, deletedAt: null },
      });
      mockTx.$queryRaw.mockImplementation(() => {
        callOrder.push('queryRawForUpdate');
        return Promise.resolve([{ id: 1 }]);
      });
      mockTx.discussionVote.findUnique.mockImplementation(() => {
        callOrder.push('voteFindUnique');
        return Promise.resolve(null);
      });
      mockTx.discussionVote.create.mockImplementation(() => {
        callOrder.push('voteCreate');
        return Promise.resolve({ id: 100 });
      });
      mockTx.discussionReply.update.mockImplementation(() => {
        callOrder.push('replyUpdate');
        return Promise.resolve({ upvoteCount: 1 });
      });
      mockUserService.addReputation.mockImplementation(() => {
        callOrder.push('addReputation');
        return Promise.resolve({ currentReputationPoints: 1 });
      });

      const result = await service.toggleVote(20, 1);

      expect(result).toEqual({ voted: true, upvoteCount: 1 });
      expect(callOrder).toEqual([
        'queryRawForUpdate',
        'voteFindUnique',
        'voteCreate',
        'replyUpdate',
        'addReputation',
      ]);
      const [stringsArg, ...values] = mockTx.$queryRaw.mock.calls[0];
      const sql = stringsArg.join('?');
      expect(sql).toContain('FOR UPDATE');
      expect(sql).toContain('discussion_threads');
      expect(sql).toContain('t.deleted_at IS NULL');
      expect(values).toEqual([1]);
    });

    it('throws 404 NotFoundException inside tx when reply is soft-deleted before FOR UPDATE lock', async () => {
      mockPrisma.discussionReply.findUnique.mockResolvedValue({
        id: 1,
        authorId: 10,
        deletedAt: null,
        thread: { id: 5, deletedAt: null },
      });
      mockTx.$queryRaw.mockResolvedValue([]);

      await expect(service.toggleVote(20, 1)).rejects.toThrow(
        new NotFoundException('Balasan diskusi tidak ditemukan'),
      );
      expect(mockPrisma.$transaction).toHaveBeenCalledTimes(1);
      expect(mockTx.discussionVote.findUnique).not.toHaveBeenCalled();
      expect(mockTx.discussionVote.create).not.toHaveBeenCalled();
      expect(mockTx.discussionReply.update).not.toHaveBeenCalled();
      expect(mockUserService.addReputation).not.toHaveBeenCalled();
    });

    it('retries P2034 deadlock up to 5 times with jittered backoff and rethrows if all 6 attempts fail', async () => {
      mockPrisma.discussionReply.findUnique.mockResolvedValue({
        id: 1,
        authorId: 10,
        deletedAt: null,
        thread: { id: 5, deletedAt: null },
      });
      const deadlockErr = Object.assign(new Error('Deadlock found'), {
        code: 'P2034',
      });
      mockTx.discussionVote.findUnique.mockResolvedValue(null);
      mockTx.discussionVote.create
        .mockRejectedValueOnce(deadlockErr)
        .mockRejectedValueOnce(deadlockErr)
        .mockRejectedValueOnce(deadlockErr)
        .mockRejectedValueOnce(deadlockErr)
        .mockRejectedValueOnce(deadlockErr)
        .mockResolvedValueOnce({ id: 105 });
      mockTx.discussionReply.update.mockResolvedValue({ upvoteCount: 1 });

      const result = await service.toggleVote(20, 1);

      expect(mockPrisma.$transaction).toHaveBeenCalledTimes(6);
      expect(result).toEqual({ voted: true, upvoteCount: 1 });

      mockPrisma.$transaction.mockClear();
      mockTx.discussionVote.create.mockReset();
      mockTx.discussionVote.create.mockRejectedValue(deadlockErr);

      await expect(service.toggleVote(20, 1)).rejects.toThrow('Deadlock found');
      expect(mockPrisma.$transaction).toHaveBeenCalledTimes(6);
    });
  });

  describe('selectBestAnswer', () => {
    it('validates thread existence, ownership, reply existence, same thread, and non-self answer', async () => {
      mockPrisma.discussionThread.findUnique.mockResolvedValue(null);
      await expect(service.selectBestAnswer(10, 1, 2)).rejects.toThrow(
        new NotFoundException('Diskusi tidak ditemukan'),
      );

      mockPrisma.discussionThread.findUnique.mockResolvedValue({
        id: 1,
        authorId: 10,
        title: 'T',
        bountyCoins: 0,
        isResolved: false,
        deletedAt: null,
      });
      await expect(service.selectBestAnswer(99, 1, 2)).rejects.toThrow(
        new ForbiddenException(
          'Hanya pemilik diskusi yang dapat memilih jawaban terbaik',
        ),
      );

      mockPrisma.discussionReply.findUnique.mockResolvedValue(null);
      await expect(service.selectBestAnswer(10, 1, 2)).rejects.toThrow(
        new NotFoundException('Balasan diskusi tidak ditemukan'),
      );

      mockPrisma.discussionReply.findUnique.mockResolvedValue({
        id: 2,
        threadId: 1,
        authorId: 20,
        deletedAt: new Date(),
      });
      await expect(service.selectBestAnswer(10, 1, 2)).rejects.toThrow(
        new NotFoundException('Balasan diskusi tidak ditemukan'),
      );

      mockPrisma.discussionReply.findUnique.mockResolvedValue({
        id: 2,
        threadId: 999,
        authorId: 20,
        deletedAt: null,
      });
      await expect(service.selectBestAnswer(10, 1, 2)).rejects.toThrow(
        new BadRequestException('Balasan tidak berasal dari diskusi ini'),
      );

      mockPrisma.discussionReply.findUnique.mockResolvedValue({
        id: 2,
        threadId: 1,
        authorId: 10,
        deletedAt: null,
      });
      await expect(service.selectBestAnswer(10, 1, 2)).rejects.toThrow(
        new BadRequestException(
          'Tidak dapat memilih balasan sendiri sebagai jawaban terbaik',
        ),
      );
    });

    it('rejects concurrent or already-resolved CAS failure (updateMany count === 0)', async () => {
      mockPrisma.discussionThread.findUnique.mockResolvedValue({
        id: 1,
        authorId: 10,
        title: 'T',
        bountyCoins: 50,
        isResolved: false,
        deletedAt: null,
      });
      mockPrisma.discussionReply.findUnique.mockResolvedValue({
        id: 2,
        threadId: 1,
        authorId: 20,
        deletedAt: null,
      });
      mockTx.discussionThread.updateMany.mockResolvedValue({ count: 0 });

      await expect(service.selectBestAnswer(10, 1, 2)).rejects.toThrow(
        new BadRequestException(
          'Diskusi sudah memiliki jawaban terbaik atau telah dihapus',
        ),
      );
      expect(mockWalletService.transferLockedCoin).not.toHaveBeenCalled();
      expect(mockUserService.addReputation).not.toHaveBeenCalled();
      expect(mockNotificationService.sendNotification).not.toHaveBeenCalled();
    });

    it('atomically marks best answer, transfers bountyCoins, awards +15 reputation, and notifies answerer in tx', async () => {
      mockPrisma.discussionThread.findUnique.mockResolvedValue({
        id: 1,
        authorId: 10,
        title: 'Integral Parsial',
        bountyCoins: 50,
        isResolved: false,
        deletedAt: null,
      });
      mockPrisma.discussionReply.findUnique.mockResolvedValue({
        id: 2,
        threadId: 1,
        authorId: 20,
        deletedAt: null,
      });
      mockTx.discussionThread.updateMany.mockResolvedValue({ count: 1 });
      mockTx.discussionReply.update.mockResolvedValue({ id: 2 });
      mockWalletService.getWallet.mockResolvedValue({
        id: 88,
        uuid: 'target-wallet-uuid',
        userId: 20,
      });

      const result = await service.selectBestAnswer(10, 1, 2);

      expect(mockTx.discussionThread.updateMany).toHaveBeenCalledWith({
        where: { id: 1, isResolved: false, deletedAt: null },
        data: { isResolved: true, bestReplyId: 2 },
      });
      expect(mockTx.discussionReply.update).toHaveBeenCalledWith({
        where: { id: 2 },
        data: { isBestAnswer: true },
        select: { id: true },
      });
      expect(mockWalletService.getWallet).toHaveBeenCalledWith(20, mockTx);
      expect(mockWalletService.transferLockedCoin).toHaveBeenCalledWith(
        10,
        'target-wallet-uuid',
        50,
        'Hadiah bounty diskusi #1',
        mockTx,
      );
      expect(mockUserService.addReputation).toHaveBeenCalledWith(
        20,
        15,
        mockTx,
      );
      expect(mockNotificationService.sendNotification).toHaveBeenCalledWith(
        {
          recipientId: 20,
          title: 'Jawaban Terbaik Dipilih!',
          message:
            'Balasan Anda dipilih sebagai jawaban terbaik di "Integral Parsial" dan menerima 50 koin bounty',
          notificationType: NotificationType.DISCUSSION,
          targetUrl: '/discussions/1',
        },
        mockTx,
      );
      expect(result).toEqual({
        message: 'Jawaban terbaik berhasil dipilih',
        threadId: 1,
        bestReplyId: 2,
        bountyCoinsAwarded: 50,
        reputationAwarded: 15,
      });
    });

    it('skips wallet calls when bountyCoins is 0', async () => {
      mockPrisma.discussionThread.findUnique.mockResolvedValue({
        id: 1,
        authorId: 10,
        title: 'Tanpa Bounty',
        bountyCoins: 0,
        isResolved: false,
        deletedAt: null,
      });
      mockPrisma.discussionReply.findUnique.mockResolvedValue({
        id: 2,
        threadId: 1,
        authorId: 20,
        deletedAt: null,
      });
      mockTx.discussionThread.updateMany.mockResolvedValue({ count: 1 });
      mockTx.discussionReply.update.mockResolvedValue({ id: 2 });

      const result = await service.selectBestAnswer(10, 1, 2);

      expect(mockWalletService.getWallet).not.toHaveBeenCalled();
      expect(mockWalletService.transferLockedCoin).not.toHaveBeenCalled();
      expect(mockUserService.addReputation).toHaveBeenCalledWith(
        20,
        15,
        mockTx,
      );
      expect(result.bountyCoinsAwarded).toBe(0);
    });

    it('auto-provisions winner CoinWallet via getWallet(authorId, tx) before transferring bounty when winner has no wallet yet', async () => {
      mockPrisma.discussionThread.findUnique.mockResolvedValue({
        id: 7,
        authorId: 10,
        title: 'Bounty Tanpa Dompet Pemenang',
        bountyCoins: 25,
        isResolved: false,
        deletedAt: null,
      });
      mockPrisma.discussionReply.findUnique.mockResolvedValue({
        id: 3,
        threadId: 7,
        authorId: 40,
        deletedAt: null,
      });
      mockTx.discussionThread.updateMany.mockResolvedValue({ count: 1 });
      mockTx.discussionReply.update.mockResolvedValue({ id: 3 });
      mockWalletService.getWallet.mockResolvedValue({
        id: 200,
        uuid: 'auto-created-wallet-uuid',
        userId: 40,
        balance: 0,
        lockedBalance: 0,
      });

      const result = await service.selectBestAnswer(10, 7, 3);

      expect(mockWalletService.getWallet).toHaveBeenCalledWith(40, mockTx);
      expect(mockWalletService.transferLockedCoin).toHaveBeenCalledWith(
        10,
        'auto-created-wallet-uuid',
        25,
        'Hadiah bounty diskusi #7',
        mockTx,
      );
      expect(result.bountyCoinsAwarded).toBe(25);
    });
  });

  describe('remove', () => {
    const ownerUser: AuthenticatedUser = {
      id: 10,
      uuid: 'u-10',
      username: 'andi',
      role: Role.USER,
    };
    const otherUser: AuthenticatedUser = {
      id: 99,
      uuid: 'u-99',
      username: 'other',
      role: Role.USER,
    };
    const adminUser: AuthenticatedUser = {
      id: 1,
      uuid: 'u-admin',
      username: 'admin',
      role: Role.ADMIN,
    };

    it('throws 404 when thread missing/deleted and 403 when caller is neither author nor ADMIN', async () => {
      mockPrisma.discussionThread.findUnique.mockResolvedValue(null);
      await expect(service.remove(ownerUser, 1)).rejects.toThrow(
        new NotFoundException('Diskusi tidak ditemukan'),
      );

      mockPrisma.discussionThread.findUnique.mockResolvedValue({
        id: 1,
        authorId: 10,
        bountyCoins: 50,
        deletedAt: null,
      });
      await expect(service.remove(otherUser, 1)).rejects.toThrow(
        new ForbiddenException(
          'Anda tidak memiliki akses untuk menghapus diskusi ini',
        ),
      );
    });

    it('unlocks bountyCoins when unresolved thread with bountyCoins > 0 is deleted', async () => {
      mockPrisma.discussionThread.findUnique.mockResolvedValue({
        id: 1,
        authorId: 10,
        bountyCoins: 50,
        deletedAt: null,
      });
      mockTx.discussionThread.updateMany.mockResolvedValueOnce({ count: 1 });

      const result = await service.remove(ownerUser, 1);

      expect(mockTx.discussionThread.updateMany).toHaveBeenCalledWith({
        where: { id: 1, deletedAt: null, isResolved: false },
        data: { deletedAt: expect.any(Date) },
      });
      expect(mockWalletService.unlockCoin).toHaveBeenCalledWith(10, 50, mockTx);
      expect(result).toEqual({
        message: 'Diskusi berhasil dihapus',
        id: 1,
        unlockedBountyCoins: 50,
      });
    });

    it('does NOT unlock bountyCoins when resolved thread is deleted (two-phase CAS handles concurrent best-answer)', async () => {
      mockPrisma.discussionThread.findUnique.mockResolvedValue({
        id: 1,
        authorId: 10,
        bountyCoins: 50,
        deletedAt: null,
      });
      mockTx.discussionThread.updateMany
        .mockResolvedValueOnce({ count: 0 }) // isResolved: false missed
        .mockResolvedValueOnce({ count: 1 }); // isResolved: true matched

      const result = await service.remove(adminUser, 1);

      expect(mockWalletService.unlockCoin).not.toHaveBeenCalled();
      expect(result).toEqual({
        message: 'Diskusi berhasil dihapus',
        id: 1,
        unlockedBountyCoins: 0,
      });
    });

    it('throws 404 when concurrent delete already soft-deleted the thread', async () => {
      mockPrisma.discussionThread.findUnique.mockResolvedValue({
        id: 1,
        authorId: 10,
        bountyCoins: 50,
        deletedAt: null,
      });
      mockTx.discussionThread.updateMany
        .mockResolvedValueOnce({ count: 0 })
        .mockResolvedValueOnce({ count: 0 });

      await expect(service.remove(ownerUser, 1)).rejects.toThrow(
        new NotFoundException('Diskusi tidak ditemukan'),
      );
      expect(mockWalletService.unlockCoin).not.toHaveBeenCalled();
    });
  });
});
