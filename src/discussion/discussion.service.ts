import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import type { AuthenticatedUser } from '../auth/decorators/current-user.decorator.js';
import type { Prisma } from '../generated/prisma/client.js';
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
import { CreateDiscussionDto } from './dto/create-discussion.dto.js';
import { CreateReplyDto } from './dto/create-reply.dto.js';
import { QueryDiscussionDto } from './dto/query-discussion.dto.js';

const DISCUSSION_AUTHOR_SELECT = {
  id: true,
  uuid: true,
  username: true,
  profile: {
    select: {
      fullName: true,
      avatarUrl: true,
      reputationPoints: true,
    },
  },
} as const;

export interface DiscussionAuthorSummary {
  id: number;
  uuid: string;
  username: string;
  profile: {
    fullName: string;
    avatarUrl: string | null;
    reputationPoints: number;
  } | null;
}

export interface DiscussionReplyNode {
  id: number;
  uuid: string;
  threadId: number;
  authorId: number;
  parentReplyId: number | null;
  content: string;
  isBestAnswer: boolean;
  upvoteCount: number;
  createdAt: Date;
  updatedAt: Date;
  author: DiscussionAuthorSummary;
  childReplies: DiscussionReplyNode[];
}

interface RawDiscussionReplyRow {
  id: number;
  uuid: string;
  threadId: number;
  authorId: number;
  parentReplyId: number | null;
  content: string;
  isBestAnswer: boolean;
  upvoteCount: number;
  createdAt: Date;
  updatedAt: Date;
  author: DiscussionAuthorSummary;
}

interface RawLinkedTryoutQuestion {
  id: number;
  uuid: string;
  subtestId: number;
  questionText: string;
  imageUrl: string | null;
  questionType: QuestionType;
  deletedAt: Date | null;
}

interface RawLinkedLesson {
  id: number;
  uuid: string;
  moduleId: number;
  title: string;
  slug: string;
  estimatedReadMinutes: number;
  isPreviewFree: boolean;
  deletedAt: Date | null;
}

function escapeLikePattern(value: string): string {
  return value.replace(/[\\%_]/g, (ch) => `\\${ch}`);
}

function buildReplyTree(rows: RawDiscussionReplyRow[]): DiscussionReplyNode[] {
  const nodeMap = new Map<number, DiscussionReplyNode>();
  const orderedNodes: DiscussionReplyNode[] = [];

  for (const row of rows) {
    const node: DiscussionReplyNode = {
      ...row,
      childReplies: [],
    };
    nodeMap.set(node.id, node);
    orderedNodes.push(node);
  }

  const roots: DiscussionReplyNode[] = [];
  for (const node of orderedNodes) {
    if (
      node.parentReplyId !== null &&
      node.parentReplyId !== node.id &&
      nodeMap.has(node.parentReplyId)
    ) {
      nodeMap.get(node.parentReplyId)!.childReplies.push(node);
    } else {
      roots.push(node);
    }
  }

  return roots;
}

@Injectable()
export class DiscussionService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly walletService: WalletService,
    private readonly userService: UserService,
    private readonly notificationService: NotificationService,
  ) {}

  private isUniqueConstraintError(err: unknown): boolean {
    if (!err || typeof err !== 'object') {
      return false;
    }
    return (err as { code?: unknown }).code === 'P2002';
  }

  private isDeadlockError(err: unknown): boolean {
    if (!err || typeof err !== 'object') {
      return false;
    }
    const candidate = err as { code?: unknown; message?: unknown };
    if (candidate.code === 'P2034') {
      return true;
    }
    if (typeof candidate.message === 'string') {
      const msg = candidate.message;
      return (
        msg.includes('deadlock') ||
        msg.includes('ER_LOCK_DEADLOCK') ||
        msg.includes('write conflict')
      );
    }
    return false;
  }

  async findAll(query?: QueryDiscussionDto) {
    const page = Math.max(1, Number(query?.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(query?.limit) || 20));
    const skip = (page - 1) * limit;

    const escapedSearch = query?.search
      ? escapeLikePattern(query.search)
      : undefined;

    const where: Prisma.DiscussionThreadWhereInput = {
      deletedAt: null,
      ...(query?.category !== undefined ? { category: query.category } : {}),
      ...(query?.tryoutQuestionId !== undefined
        ? { tryoutQuestionId: query.tryoutQuestionId }
        : {}),
      ...(query?.lessonId !== undefined ? { lessonId: query.lessonId } : {}),
      ...(query?.isResolved !== undefined
        ? { isResolved: query.isResolved }
        : {}),
      ...(escapedSearch
        ? {
            OR: [
              { title: { contains: escapedSearch, mode: 'insensitive' } },
              { content: { contains: escapedSearch, mode: 'insensitive' } },
            ],
          }
        : {}),
    };

    const [data, total] = await Promise.all([
      this.prisma.discussionThread.findMany({
        where,
        skip,
        take: limit,
        orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
        select: {
          id: true,
          uuid: true,
          authorId: true,
          title: true,
          content: true,
          category: true,
          tryoutQuestionId: true,
          lessonId: true,
          bountyCoins: true,
          isResolved: true,
          bestReplyId: true,
          viewCount: true,
          createdAt: true,
          updatedAt: true,
          author: {
            select: DISCUSSION_AUTHOR_SELECT,
          },
          _count: {
            select: {
              replies: {
                where: { deletedAt: null },
              },
            },
          },
        },
      }),
      this.prisma.discussionThread.count({ where }),
    ]);

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(threadId: number) {
    const viewed = await this.prisma.discussionThread.updateMany({
      where: { id: threadId, deletedAt: null },
      data: { viewCount: { increment: 1 } },
    });

    if (viewed.count === 0) {
      throw new NotFoundException('Diskusi tidak ditemukan');
    }

    const thread = await this.prisma.discussionThread.findFirst({
      where: { id: threadId, deletedAt: null },
      select: {
        id: true,
        uuid: true,
        authorId: true,
        title: true,
        content: true,
        category: true,
        tryoutQuestionId: true,
        lessonId: true,
        bountyCoins: true,
        isResolved: true,
        bestReplyId: true,
        viewCount: true,
        createdAt: true,
        updatedAt: true,
        author: {
          select: DISCUSSION_AUTHOR_SELECT,
        },
        tryoutQuestion: {
          select: {
            id: true,
            uuid: true,
            subtestId: true,
            questionText: true,
            imageUrl: true,
            questionType: true,
            deletedAt: true,
          },
        },
        lesson: {
          select: {
            id: true,
            uuid: true,
            moduleId: true,
            title: true,
            slug: true,
            estimatedReadMinutes: true,
            isPreviewFree: true,
            deletedAt: true,
          },
        },
        replies: {
          where: { deletedAt: null },
          orderBy: [{ createdAt: 'asc' }, { id: 'asc' }],
          select: {
            id: true,
            uuid: true,
            threadId: true,
            authorId: true,
            parentReplyId: true,
            content: true,
            isBestAnswer: true,
            upvoteCount: true,
            createdAt: true,
            updatedAt: true,
            author: {
              select: DISCUSSION_AUTHOR_SELECT,
            },
          },
        },
      },
    });

    if (!thread) {
      throw new NotFoundException('Diskusi tidak ditemukan');
    }

    const rawTryoutQuestion =
      thread.tryoutQuestion as RawLinkedTryoutQuestion | null;
    const tryoutQuestion =
      rawTryoutQuestion && rawTryoutQuestion.deletedAt === null
        ? {
            id: rawTryoutQuestion.id,
            uuid: rawTryoutQuestion.uuid,
            subtestId: rawTryoutQuestion.subtestId,
            questionText: rawTryoutQuestion.questionText,
            imageUrl: rawTryoutQuestion.imageUrl,
            questionType: rawTryoutQuestion.questionType,
          }
        : null;

    const rawLesson = thread.lesson as RawLinkedLesson | null;
    const lesson =
      rawLesson && rawLesson.deletedAt === null
        ? {
            id: rawLesson.id,
            uuid: rawLesson.uuid,
            moduleId: rawLesson.moduleId,
            title: rawLesson.title,
            slug: rawLesson.slug,
            estimatedReadMinutes: rawLesson.estimatedReadMinutes,
            isPreviewFree: rawLesson.isPreviewFree,
          }
        : null;

    return {
      ...thread,
      tryoutQuestion,
      lesson,
      replies: buildReplyTree(thread.replies),
    };
  }

  async create(userId: number, dto: CreateDiscussionDto) {
    const category = dto.category ?? DiscussionCategory.GENERAL;
    const tryoutQuestionId = dto.tryoutQuestionId ?? null;
    const lessonId = dto.lessonId ?? null;
    const bountyCoins = dto.bountyCoins ?? 0;

    if (tryoutQuestionId !== null && lessonId !== null) {
      throw new BadRequestException(
        'Diskusi hanya dapat ditautkan ke satu sumber (soal tryout atau materi)',
      );
    }

    if (
      category === DiscussionCategory.GENERAL &&
      (tryoutQuestionId !== null || lessonId !== null)
    ) {
      throw new BadRequestException(
        'Kategori GENERAL tidak dapat ditautkan ke soal tryout atau materi pelajaran',
      );
    }

    if (category === DiscussionCategory.TRYOUT_QUESTION) {
      if (lessonId !== null) {
        throw new BadRequestException(
          'Kategori TRYOUT_QUESTION tidak dapat ditautkan ke materi pelajaran',
        );
      }
      if (tryoutQuestionId === null) {
        throw new BadRequestException(
          'tryoutQuestionId wajib diisi untuk kategori TRYOUT_QUESTION',
        );
      }
    }

    if (category === DiscussionCategory.COURSE_LESSON) {
      if (tryoutQuestionId !== null) {
        throw new BadRequestException(
          'Kategori COURSE_LESSON tidak dapat ditautkan ke soal tryout',
        );
      }
      if (lessonId === null) {
        throw new BadRequestException(
          'lessonId wajib diisi untuk kategori COURSE_LESSON',
        );
      }
    }

    if (tryoutQuestionId !== null) {
      const question = await this.prisma.tryoutQuestion.findUnique({
        where: { id: tryoutQuestionId },
        select: { id: true, deletedAt: true },
      });
      if (!question || question.deletedAt !== null) {
        throw new NotFoundException('Soal tryout tidak ditemukan');
      }
    }

    if (lessonId !== null) {
      const lesson = await this.prisma.lessonMaterial.findUnique({
        where: { id: lessonId },
        select: { id: true, deletedAt: true },
      });
      if (!lesson || lesson.deletedAt !== null) {
        throw new NotFoundException('Materi pelajaran tidak ditemukan');
      }
    }

    return this.prisma.$transaction(async (tx) => {
      if (bountyCoins > 0) {
        await this.walletService.lockCoin(userId, bountyCoins, tx);
      }

      return tx.discussionThread.create({
        data: {
          authorId: userId,
          title: dto.title,
          content: dto.content,
          category,
          tryoutQuestionId,
          lessonId,
          bountyCoins,
        },
        select: {
          id: true,
          uuid: true,
          authorId: true,
          title: true,
          content: true,
          category: true,
          tryoutQuestionId: true,
          lessonId: true,
          bountyCoins: true,
          isResolved: true,
          bestReplyId: true,
          viewCount: true,
          createdAt: true,
          updatedAt: true,
          author: {
            select: DISCUSSION_AUTHOR_SELECT,
          },
        },
      });
    });
  }

  async createReply(userId: number, threadId: number, dto: CreateReplyDto) {
    const thread = await this.prisma.discussionThread.findUnique({
      where: { id: threadId },
      select: { id: true, authorId: true, title: true, deletedAt: true },
    });

    if (!thread || thread.deletedAt !== null) {
      throw new NotFoundException('Diskusi tidak ditemukan');
    }

    const parentReplyId = dto.parentReplyId ?? null;
    if (parentReplyId !== null) {
      const parentReply = await this.prisma.discussionReply.findUnique({
        where: { id: parentReplyId },
        select: { id: true, threadId: true, deletedAt: true },
      });

      if (!parentReply || parentReply.deletedAt !== null) {
        throw new NotFoundException('Balasan induk tidak ditemukan');
      }

      if (parentReply.threadId !== threadId) {
        throw new BadRequestException(
          'Balasan induk tidak berasal dari diskusi ini',
        );
      }
    }

    return this.prisma.$transaction(async (tx) => {
      const reply = await tx.discussionReply.create({
        data: {
          threadId,
          authorId: userId,
          parentReplyId,
          content: dto.content,
        },
        select: {
          id: true,
          uuid: true,
          threadId: true,
          authorId: true,
          parentReplyId: true,
          content: true,
          isBestAnswer: true,
          upvoteCount: true,
          createdAt: true,
          updatedAt: true,
          author: {
            select: DISCUSSION_AUTHOR_SELECT,
          },
        },
      });

      if (userId !== thread.authorId) {
        await this.notificationService.sendNotification(
          {
            recipientId: thread.authorId,
            title: 'Balasan Baru di Diskusi Anda',
            message: `Seseorang membalas diskusi "${thread.title}"`,
            notificationType: NotificationType.DISCUSSION,
            targetUrl: `/discussions/${thread.id}`,
          },
          tx,
        );
      }

      return reply;
    });
  }

  async toggleVote(userId: number, replyId: number) {
    const reply = await this.prisma.discussionReply.findUnique({
      where: { id: replyId },
      select: {
        id: true,
        authorId: true,
        deletedAt: true,
        thread: {
          select: {
            id: true,
            deletedAt: true,
          },
        },
      },
    });

    if (
      !reply ||
      reply.deletedAt !== null ||
      !reply.thread ||
      reply.thread.deletedAt !== null
    ) {
      throw new NotFoundException('Balasan diskusi tidak ditemukan');
    }

    if (reply.authorId === userId) {
      throw new BadRequestException(
        'Tidak dapat memberikan vote pada balasan sendiri',
      );
    }

    const maxDeadlockRetries = 5;
    for (let attempt = 0; attempt <= maxDeadlockRetries; attempt++) {
      try {
        const txResult = await this.prisma.$transaction(async (tx) => {
          const lockedReplies = await tx.$queryRaw<Array<{ id: number }>>`
            SELECT r.id
            FROM discussion_replies r
            INNER JOIN discussion_threads t ON t.id = r.thread_id
            WHERE r.id = ${replyId}
              AND r.deleted_at IS NULL
              AND t.deleted_at IS NULL
            FOR UPDATE
          `;

          if (lockedReplies.length === 0) {
            throw new NotFoundException('Balasan diskusi tidak ditemukan');
          }

          const existing = await tx.discussionVote.findUnique({
            where: {
              replyId_userId: {
                replyId,
                userId,
              },
            },
          });

          if (existing) {
            const deleted = await tx.discussionVote.deleteMany({
              where: { id: existing.id },
            });

            if (deleted.count === 0) {
              return { raced: true as const };
            }

            const updatedReply = await tx.discussionReply.update({
              where: { id: replyId },
              data: { upvoteCount: { decrement: 1 } },
              select: { upvoteCount: true },
            });

            await this.userService.addReputation(reply.authorId, -1, tx);

            return {
              raced: false as const,
              voted: false,
              upvoteCount: updatedReply.upvoteCount,
            };
          }

          await tx.discussionVote.create({
            data: {
              replyId,
              userId,
            },
          });

          const updatedReply = await tx.discussionReply.update({
            where: { id: replyId },
            data: { upvoteCount: { increment: 1 } },
            select: { upvoteCount: true },
          });

          await this.userService.addReputation(reply.authorId, 1, tx);

          return {
            raced: false as const,
            voted: true,
            upvoteCount: updatedReply.upvoteCount,
          };
        });

        if (!txResult.raced) {
          return {
            voted: txResult.voted,
            upvoteCount: txResult.upvoteCount,
          };
        }

        const [freshReply, currentVote] = await Promise.all([
          this.prisma.discussionReply.findUnique({
            where: { id: replyId },
            select: { upvoteCount: true },
          }),
          this.prisma.discussionVote.findUnique({
            where: { replyId_userId: { replyId, userId } },
            select: { id: true },
          }),
        ]);

        return {
          voted: Boolean(currentVote),
          upvoteCount: freshReply?.upvoteCount ?? 0,
        };
      } catch (err: unknown) {
        if (this.isUniqueConstraintError(err)) {
          const [freshReply, currentVote] = await Promise.all([
            this.prisma.discussionReply.findUnique({
              where: { id: replyId },
              select: { upvoteCount: true },
            }),
            this.prisma.discussionVote.findUnique({
              where: { replyId_userId: { replyId, userId } },
              select: { id: true },
            }),
          ]);

          return {
            voted: currentVote === undefined ? true : Boolean(currentVote),
            upvoteCount: freshReply?.upvoteCount ?? 0,
          };
        }

        if (this.isDeadlockError(err) && attempt < maxDeadlockRetries) {
          const baseDelayMs = 15 * (attempt + 1);
          const jitterMs = Math.floor(Math.random() * 25);
          await new Promise((resolve) =>
            setTimeout(resolve, baseDelayMs + jitterMs),
          );
          continue;
        }

        throw err;
      }
    }

    throw new BadRequestException('Gagal memproses vote balasan');
  }

  async selectBestAnswer(userId: number, threadId: number, replyId: number) {
    const thread = await this.prisma.discussionThread.findUnique({
      where: { id: threadId },
      select: {
        id: true,
        authorId: true,
        title: true,
        bountyCoins: true,
        isResolved: true,
        deletedAt: true,
      },
    });

    if (!thread || thread.deletedAt !== null) {
      throw new NotFoundException('Diskusi tidak ditemukan');
    }

    if (thread.authorId !== userId) {
      throw new ForbiddenException(
        'Hanya pemilik diskusi yang dapat memilih jawaban terbaik',
      );
    }

    const reply = await this.prisma.discussionReply.findUnique({
      where: { id: replyId },
      select: {
        id: true,
        threadId: true,
        authorId: true,
        deletedAt: true,
      },
    });

    if (!reply || reply.deletedAt !== null) {
      throw new NotFoundException('Balasan diskusi tidak ditemukan');
    }

    if (reply.threadId !== threadId) {
      throw new BadRequestException('Balasan tidak berasal dari diskusi ini');
    }

    if (reply.authorId === thread.authorId) {
      throw new BadRequestException(
        'Tidak dapat memilih balasan sendiri sebagai jawaban terbaik',
      );
    }

    return this.prisma.$transaction(async (tx) => {
      const claimed = await tx.discussionThread.updateMany({
        where: {
          id: threadId,
          isResolved: false,
          deletedAt: null,
        },
        data: {
          isResolved: true,
          bestReplyId: replyId,
        },
      });

      if (claimed.count === 0) {
        throw new BadRequestException(
          'Diskusi sudah memiliki jawaban terbaik atau telah dihapus',
        );
      }

      const updatedReply = await tx.discussionReply.update({
        where: { id: replyId },
        data: { isBestAnswer: true },
        select: { id: true },
      });

      if (thread.bountyCoins > 0) {
        const targetWallet = await this.walletService.getWallet(
          reply.authorId,
          tx,
        );
        await this.walletService.transferLockedCoin(
          thread.authorId,
          targetWallet.uuid,
          thread.bountyCoins,
          `Hadiah bounty diskusi #${thread.id}`,
          tx,
        );
      }

      await this.userService.addReputation(reply.authorId, 15, tx);

      await this.notificationService.sendNotification(
        {
          recipientId: reply.authorId,
          title: 'Jawaban Terbaik Dipilih!',
          message:
            thread.bountyCoins > 0
              ? `Balasan Anda dipilih sebagai jawaban terbaik di "${thread.title}" dan menerima ${thread.bountyCoins} koin bounty`
              : `Balasan Anda dipilih sebagai jawaban terbaik di "${thread.title}"`,
          notificationType: NotificationType.DISCUSSION,
          targetUrl: `/discussions/${thread.id}`,
        },
        tx,
      );

      return {
        message: 'Jawaban terbaik berhasil dipilih',
        threadId: thread.id,
        bestReplyId: updatedReply.id,
        bountyCoinsAwarded: thread.bountyCoins,
        reputationAwarded: 15,
      };
    });
  }

  async remove(user: AuthenticatedUser, threadId: number) {
    const thread = await this.prisma.discussionThread.findUnique({
      where: { id: threadId },
      select: {
        id: true,
        authorId: true,
        bountyCoins: true,
        deletedAt: true,
      },
    });

    if (!thread || thread.deletedAt !== null) {
      throw new NotFoundException('Diskusi tidak ditemukan');
    }

    if (thread.authorId !== user.id && user.role !== Role.ADMIN) {
      throw new ForbiddenException(
        'Anda tidak memiliki akses untuk menghapus diskusi ini',
      );
    }

    return this.prisma.$transaction(async (tx) => {
      const now = new Date();
      let unlockedBountyCoins = 0;

      const deletedUnresolved = await tx.discussionThread.updateMany({
        where: {
          id: threadId,
          deletedAt: null,
          isResolved: false,
        },
        data: { deletedAt: now },
      });

      if (deletedUnresolved.count === 1) {
        if (thread.bountyCoins > 0) {
          await this.walletService.unlockCoin(
            thread.authorId,
            thread.bountyCoins,
            tx,
          );
          unlockedBountyCoins = thread.bountyCoins;
        }
      } else {
        const deletedResolved = await tx.discussionThread.updateMany({
          where: {
            id: threadId,
            deletedAt: null,
            isResolved: true,
          },
          data: { deletedAt: now },
        });

        if (deletedResolved.count === 0) {
          throw new NotFoundException('Diskusi tidak ditemukan');
        }
      }

      return {
        message: 'Diskusi berhasil dihapus',
        id: threadId,
        unlockedBountyCoins,
      };
    });
  }
}
