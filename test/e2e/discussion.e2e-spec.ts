import { describe, it, expect, beforeAll, afterAll, beforeEach } from 'vitest';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { createTestApp } from '../helpers/test-app.helper.js';
import { createTestToken, createAdminToken } from '../helpers/auth.helper.js';
import {
  CoinTransactionType,
  DiscussionCategory,
  NotificationType,
  QuestionType,
  Role,
} from '../../src/generated/prisma/enums.js';

describe('Discussion Q&A E2E Suite (Tiers 1-4)', () => {
  let app: INestApplication;
  let studentOneToken: string;
  let studentTwoToken: string;
  let studentThreeToken: string;
  let adminToken: string;

  let users: Map<number, any>;
  let profiles: Map<number, any>;
  let wallets: Map<number, any>;
  let transactions: any[];
  let notifications: any[];
  let tryoutQuestions: Map<number, any>;
  let lessonMaterials: Map<number, any>;
  let threads: any[];
  let replies: any[];
  let votes: any[];
  let nextThreadId: number;
  let nextReplyId: number;
  let nextVoteId: number;
  let nextNotifId: number;
  let nextTxId: number;

  function resetState() {
    users = new Map<number, any>([
      [
        1,
        {
          id: 1,
          uuid: '00000000-0000-0000-0000-000000000001',
          username: 'student_one',
          role: Role.USER,
        },
      ],
      [
        2,
        {
          id: 2,
          uuid: '00000000-0000-0000-0000-000000000002',
          username: 'student_two',
          role: Role.USER,
        },
      ],
      [
        3,
        {
          id: 3,
          uuid: '00000000-0000-0000-0000-000000000003',
          username: 'student_three',
          role: Role.USER,
        },
      ],
      [
        999,
        {
          id: 999,
          uuid: '00000000-0000-0000-0000-000000000999',
          username: 'admin_user',
          role: Role.ADMIN,
        },
      ],
    ]);

    profiles = new Map<number, any>([
      [
        1,
        {
          id: 1,
          userId: 1,
          fullName: 'Student One',
          avatarUrl: 'https://cdn.example.com/1.png',
          reputationPoints: 10,
        },
      ],
      [
        2,
        {
          id: 2,
          userId: 2,
          fullName: 'Student Two',
          avatarUrl: null,
          reputationPoints: 20,
        },
      ],
      [
        3,
        {
          id: 3,
          userId: 3,
          fullName: 'Student Three',
          avatarUrl: null,
          reputationPoints: 5,
        },
      ],
      [
        999,
        {
          id: 999,
          userId: 999,
          fullName: 'Admin BelajarKita',
          avatarUrl: null,
          reputationPoints: 100,
        },
      ],
    ]);

    wallets = new Map<number, any>([
      [
        1,
        {
          id: 1,
          uuid: '00000000-0000-0000-0000-100000000001',
          userId: 1,
          balance: 100,
          lockedBalance: 0,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
      [
        2,
        {
          id: 2,
          uuid: '00000000-0000-0000-0000-100000000002',
          userId: 2,
          balance: 40,
          lockedBalance: 0,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
      [
        3,
        {
          id: 3,
          uuid: '00000000-0000-0000-0000-100000000003',
          userId: 3,
          balance: 10,
          lockedBalance: 0,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
    ]);

    tryoutQuestions = new Map<number, any>([
      [
        10,
        {
          id: 10,
          uuid: '00000000-0000-0000-0000-500000000010',
          subtestId: 2,
          questionText: 'Berapakah hasil limit x->0 (sin 2x)/x?',
          imageUrl: null,
          questionType: QuestionType.MULTIPLE_CHOICE,
          explanationText: 'SPOILER_EXPLANATION: Gunakan identitas sin(ax)/x -> a = 2',
          difficultyWeight: 1.5,
          orderIndex: 1,
          deletedAt: null,
        },
      ],
      [
        11,
        {
          id: 11,
          uuid: '00000000-0000-0000-0000-500000000011',
          subtestId: 2,
          questionText: 'Deleted question',
          imageUrl: null,
          questionType: QuestionType.MULTIPLE_CHOICE,
          explanationText: 'SPOILER',
          difficultyWeight: 1.0,
          orderIndex: 2,
          deletedAt: new Date('2026-01-01T00:00:00Z'),
        },
      ],
    ]);

    lessonMaterials = new Map<number, any>([
      [
        20,
        {
          id: 20,
          uuid: '00000000-0000-0000-0000-600000000020',
          moduleId: 4,
          title: 'Matriks & Determinan',
          slug: 'matriks-dan-determinan',
          estimatedReadMinutes: 12,
          isPreviewFree: true,
          blocks: [{ type: 'MARKDOWN', content: 'SECRET_FULL_CONTENT' }],
          orderIndex: 1,
          deletedAt: null,
        },
      ],
      [
        21,
        {
          id: 21,
          uuid: '00000000-0000-0000-0000-600000000021',
          moduleId: 4,
          title: 'Deleted Lesson',
          slug: 'deleted-lesson',
          estimatedReadMinutes: 5,
          isPreviewFree: false,
          blocks: [],
          orderIndex: 2,
          deletedAt: new Date('2026-01-01T00:00:00Z'),
        },
      ],
    ]);

    threads = [];
    replies = [];
    votes = [];
    notifications = [];
    transactions = [];
    nextThreadId = 1;
    nextReplyId = 1;
    nextVoteId = 1;
    nextNotifId = 1;
    nextTxId = 1;
  }

  function attachAuthor(userId: number) {
    const user = users.get(userId);
    const profile = profiles.get(userId) ?? null;
    return {
      id: user.id,
      uuid: user.uuid,
      username: user.username,
      profile: profile
        ? {
            fullName: profile.fullName,
            avatarUrl: profile.avatarUrl,
            reputationPoints: profile.reputationPoints,
          }
        : null,
    };
  }

  function filterThreads(where: any) {
    return threads.filter((t) => {
      if (where?.deletedAt === null && t.deletedAt !== null) return false;
      if (where?.category !== undefined && t.category !== where.category) {
        return false;
      }
      if (
        where?.tryoutQuestionId !== undefined &&
        t.tryoutQuestionId !== where.tryoutQuestionId
      ) {
        return false;
      }
      if (where?.lessonId !== undefined && t.lessonId !== where.lessonId) {
        return false;
      }
      if (where?.isResolved !== undefined && t.isResolved !== where.isResolved) {
        return false;
      }
      if (Array.isArray(where?.OR)) {
        const matchesOr = where.OR.some((clause: any) => {
          if (clause.title?.contains !== undefined) {
            return t.title
              .toLowerCase()
              .includes(String(clause.title.contains).toLowerCase());
          }
          if (clause.content?.contains !== undefined) {
            return t.content
              .toLowerCase()
              .includes(String(clause.content.contains).toLowerCase());
          }
          return false;
        });
        if (!matchesOr) return false;
      }
      return true;
    });
  }

  function createStatefulMockPrisma() {
    const mock: any = {
      $connect: async () => {},
      $disconnect: async () => {},
      $queryRaw: async (_strings: TemplateStringsArray, ...values: any[]) => {
        const replyId = Number(values[0]);
        const found = replies.find(
          (r) => r.id === replyId && r.deletedAt === null,
        );
        if (!found) return [];
        const thread = threads.find(
          (t) => t.id === found.threadId && t.deletedAt === null,
        );
        return thread ? [{ id: found.id }] : [];
      },
      $transaction: async (cbOrArr: any) => {
        if (typeof cbOrArr === 'function') {
          return cbOrArr(mock);
        }
        return Promise.all(cbOrArr);
      },
      tryoutQuestion: {
        findUnique: async ({ where }: any) => {
          const q = tryoutQuestions.get(where?.id);
          return q ? { ...q } : null;
        },
      },
      lessonMaterial: {
        findUnique: async ({ where }: any) => {
          const l = lessonMaterials.get(where?.id);
          return l ? { ...l } : null;
        },
      },
      userProfile: {
        findUnique: async ({ where }: any) => {
          const p = profiles.get(where?.userId);
          return p ? { ...p } : null;
        },
        update: async ({ where, data }: any) => {
          const p = profiles.get(where?.userId);
          if (data?.reputationPoints?.increment !== undefined) {
            p.reputationPoints += data.reputationPoints.increment;
          }
          return { ...p };
        },
      },
      coinWallet: {
        upsert: async ({ where }: any) => {
          let w = wallets.get(where?.userId);
          if (!w) {
            w = {
              id: wallets.size + 1,
              uuid: `00000000-0000-0000-0000-10000000000${wallets.size + 1}`,
              userId: where.userId,
              balance: 0,
              lockedBalance: 0,
              createdAt: new Date(),
              updatedAt: new Date(),
            };
            wallets.set(where.userId, w);
          }
          return { ...w };
        },
        findUnique: async ({ where }: any) => {
          for (const w of wallets.values()) {
            if (
              (where?.uuid !== undefined && w.uuid === where.uuid) ||
              (where?.userId !== undefined && w.userId === where.userId) ||
              (where?.id !== undefined && w.id === where.id)
            ) {
              return { ...w };
            }
          }
          return null;
        },
        findUniqueOrThrow: async ({ where }: any) => {
          for (const w of wallets.values()) {
            if (
              (where?.uuid !== undefined && w.uuid === where.uuid) ||
              (where?.userId !== undefined && w.userId === where.userId) ||
              (where?.id !== undefined && w.id === where.id)
            ) {
              return { ...w };
            }
          }
          throw new Error('Wallet not found');
        },
        updateMany: async ({ where, data }: any) => {
          let count = 0;
          for (const w of wallets.values()) {
            if (where?.id !== undefined && w.id !== where.id) continue;
            if (
              where?.balance?.gte !== undefined &&
              w.balance < where.balance.gte
            ) {
              continue;
            }
            if (
              where?.lockedBalance?.gte !== undefined &&
              w.lockedBalance < where.lockedBalance.gte
            ) {
              continue;
            }
            if (data?.balance?.decrement !== undefined) {
              w.balance -= data.balance.decrement;
            }
            if (data?.balance?.increment !== undefined) {
              w.balance += data.balance.increment;
            }
            if (data?.lockedBalance?.increment !== undefined) {
              w.lockedBalance += data.lockedBalance.increment;
            }
            if (data?.lockedBalance?.decrement !== undefined) {
              w.lockedBalance -= data.lockedBalance.decrement;
            }
            count++;
          }
          return { count };
        },
        update: async ({ where, data }: any) => {
          for (const w of wallets.values()) {
            if (w.id === where?.id) {
              if (data?.balance?.increment !== undefined) {
                w.balance += data.balance.increment;
              }
              return { ...w };
            }
          }
          throw new Error('Wallet not found');
        },
      },
      coinTransaction: {
        create: async ({ data }: any) => {
          const row = {
            id: nextTxId++,
            uuid: `00000000-0000-0000-0000-700000000${String(nextTxId).padStart(3, '0')}`,
            ...data,
            createdAt: new Date(),
          };
          transactions.push(row);
          return row;
        },
      },
      userNotification: {
        create: async ({ data }: any) => {
          const id = nextNotifId++;
          const row = {
            id,
            uuid: `00000000-0000-0000-0000-800000000${String(id).padStart(3, '0')}`,
            recipientId: data.recipientId,
            title: data.title,
            message: data.message,
            notificationType: data.notificationType,
            targetUrl: data.targetUrl ?? null,
            isRead: false,
            readAt: null,
            createdAt: new Date(),
          };
          notifications.push(row);
          return row;
        },
      },
      discussionThread: {
        findMany: async ({ where, skip = 0, take = 20 }: any) => {
          const rows = [...filterThreads(where)].sort((a, b) => {
            const timeDiff = b.createdAt.getTime() - a.createdAt.getTime();
            return timeDiff !== 0 ? timeDiff : b.id - a.id;
          });
          return rows.slice(skip, skip + take).map((t) => ({
            id: t.id,
            uuid: t.uuid,
            authorId: t.authorId,
            title: t.title,
            content: t.content,
            category: t.category,
            tryoutQuestionId: t.tryoutQuestionId,
            lessonId: t.lessonId,
            bountyCoins: t.bountyCoins,
            isResolved: t.isResolved,
            bestReplyId: t.bestReplyId,
            viewCount: t.viewCount,
            createdAt: t.createdAt,
            updatedAt: t.updatedAt,
            author: attachAuthor(t.authorId),
            _count: {
              replies: replies.filter(
                (r) => r.threadId === t.id && r.deletedAt === null,
              ).length,
            },
          }));
        },
        count: async ({ where }: any) => filterThreads(where).length,
        updateMany: async ({ where, data }: any) => {
          let count = 0;
          for (const t of threads) {
            if (where?.id !== undefined && t.id !== where.id) continue;
            if (where?.deletedAt === null && t.deletedAt !== null) continue;
            if (
              where?.isResolved !== undefined &&
              t.isResolved !== where.isResolved
            ) {
              continue;
            }
            if (data?.viewCount?.increment !== undefined) {
              t.viewCount += data.viewCount.increment;
            } else {
              Object.assign(t, data);
            }
            count++;
          }
          return { count };
        },
        findFirst: async ({ where }: any) => {
          const t = threads.find(
            (item) =>
              item.id === where?.id &&
              (where?.deletedAt !== null || item.deletedAt === null),
          );
          if (!t) return null;

          const rawTq = t.tryoutQuestionId
            ? tryoutQuestions.get(t.tryoutQuestionId)
            : null;
          const rawLesson = t.lessonId ? lessonMaterials.get(t.lessonId) : null;

          const activeReplies = replies
            .filter((r) => r.threadId === t.id && r.deletedAt === null)
            .sort((a, b) => {
              const diff = a.createdAt.getTime() - b.createdAt.getTime();
              return diff !== 0 ? diff : a.id - b.id;
            })
            .map((r) => ({
              id: r.id,
              uuid: r.uuid,
              threadId: r.threadId,
              authorId: r.authorId,
              parentReplyId: r.parentReplyId,
              content: r.content,
              isBestAnswer: r.isBestAnswer,
              upvoteCount: r.upvoteCount,
              createdAt: r.createdAt,
              updatedAt: r.updatedAt,
              author: attachAuthor(r.authorId),
            }));

          return {
            id: t.id,
            uuid: t.uuid,
            authorId: t.authorId,
            title: t.title,
            content: t.content,
            category: t.category,
            tryoutQuestionId: t.tryoutQuestionId,
            lessonId: t.lessonId,
            bountyCoins: t.bountyCoins,
            isResolved: t.isResolved,
            bestReplyId: t.bestReplyId,
            viewCount: t.viewCount,
            createdAt: t.createdAt,
            updatedAt: t.updatedAt,
            author: attachAuthor(t.authorId),
            tryoutQuestion: rawTq
              ? {
                  id: rawTq.id,
                  uuid: rawTq.uuid,
                  subtestId: rawTq.subtestId,
                  questionText: rawTq.questionText,
                  imageUrl: rawTq.imageUrl,
                  questionType: rawTq.questionType,
                  deletedAt: rawTq.deletedAt,
                }
              : null,
            lesson: rawLesson
              ? {
                  id: rawLesson.id,
                  uuid: rawLesson.uuid,
                  moduleId: rawLesson.moduleId,
                  title: rawLesson.title,
                  slug: rawLesson.slug,
                  estimatedReadMinutes: rawLesson.estimatedReadMinutes,
                  isPreviewFree: rawLesson.isPreviewFree,
                  deletedAt: rawLesson.deletedAt,
                }
              : null,
            replies: activeReplies,
          };
        },
        findUnique: async ({ where }: any) => {
          const t = threads.find((item) => item.id === where?.id);
          return t ? { ...t } : null;
        },
        create: async ({ data }: any) => {
          const id = nextThreadId++;
          const now = new Date(Date.UTC(2026, 0, 1, 0, 0, id));
          const row = {
            id,
            uuid: `00000000-0000-0000-0000-200000000${String(id).padStart(3, '0')}`,
            authorId: data.authorId,
            title: data.title,
            content: data.content,
            category: data.category ?? DiscussionCategory.GENERAL,
            tryoutQuestionId: data.tryoutQuestionId ?? null,
            lessonId: data.lessonId ?? null,
            bountyCoins: data.bountyCoins ?? 0,
            isResolved: false,
            bestReplyId: null,
            viewCount: 0,
            deletedAt: null,
            createdAt: now,
            updatedAt: now,
          };
          threads.push(row);
          return {
            id: row.id,
            uuid: row.uuid,
            authorId: row.authorId,
            title: row.title,
            content: row.content,
            category: row.category,
            tryoutQuestionId: row.tryoutQuestionId,
            lessonId: row.lessonId,
            bountyCoins: row.bountyCoins,
            isResolved: row.isResolved,
            bestReplyId: row.bestReplyId,
            viewCount: row.viewCount,
            createdAt: row.createdAt,
            updatedAt: row.updatedAt,
            author: attachAuthor(row.authorId),
          };
        },
      },
      discussionReply: {
        findUnique: async ({ where, select }: any) => {
          const r = replies.find((item) => item.id === where?.id);
          if (!r) return null;
          const parentThread = threads.find((t) => t.id === r.threadId) ?? null;
          if (select?.thread) {
            return {
              ...r,
              thread: parentThread
                ? { id: parentThread.id, deletedAt: parentThread.deletedAt }
                : null,
            };
          }
          return { ...r };
        },
        create: async ({ data }: any) => {
          const id = nextReplyId++;
          const now = new Date(Date.UTC(2026, 0, 1, 0, 1, id));
          const row = {
            id,
            uuid: `00000000-0000-0000-0000-300000000${String(id).padStart(3, '0')}`,
            threadId: data.threadId,
            authorId: data.authorId,
            parentReplyId: data.parentReplyId ?? null,
            content: data.content,
            isBestAnswer: false,
            upvoteCount: 0,
            deletedAt: null,
            createdAt: now,
            updatedAt: now,
          };
          replies.push(row);
          return {
            id: row.id,
            uuid: row.uuid,
            threadId: row.threadId,
            authorId: row.authorId,
            parentReplyId: row.parentReplyId,
            content: row.content,
            isBestAnswer: row.isBestAnswer,
            upvoteCount: row.upvoteCount,
            createdAt: row.createdAt,
            updatedAt: row.updatedAt,
            author: attachAuthor(row.authorId),
          };
        },
        update: async ({ where, data }: any) => {
          const r = replies.find((item) => item.id === where?.id);
          if (!r) throw new Error('Reply not found');
          if (data?.upvoteCount?.increment !== undefined) {
            r.upvoteCount += data.upvoteCount.increment;
          } else if (data?.upvoteCount?.decrement !== undefined) {
            r.upvoteCount -= data.upvoteCount.decrement;
          } else {
            Object.assign(r, data);
          }
          return { ...r };
        },
      },
      discussionVote: {
        findUnique: async ({ where }: any) => {
          const key = where?.replyId_userId;
          const found = votes.find(
            (v) => v.replyId === key?.replyId && v.userId === key?.userId,
          );
          return found ? { ...found } : null;
        },
        create: async ({ data }: any) => {
          const duplicate = votes.find(
            (v) => v.replyId === data.replyId && v.userId === data.userId,
          );
          if (duplicate) {
            const err: any = new Error('Unique constraint failed');
            err.code = 'P2002';
            throw err;
          }
          const row = {
            id: nextVoteId++,
            uuid: `00000000-0000-0000-0000-400000000${String(nextVoteId).padStart(3, '0')}`,
            replyId: data.replyId,
            userId: data.userId,
            createdAt: new Date(),
          };
          votes.push(row);
          return row;
        },
        deleteMany: async ({ where }: any) => {
          const before = votes.length;
          votes = votes.filter((v) => v.id !== where?.id);
          return { count: before - votes.length };
        },
      },
    };
    return mock;
  }

  beforeAll(async () => {
    resetState();
    const testApp = await createTestApp({
      mockPrisma: createStatefulMockPrisma(),
    });
    app = testApp.app;
    studentOneToken = createTestToken({
      id: 1,
      uuid: '00000000-0000-0000-0000-000000000001',
      username: 'student_one',
      role: Role.USER,
    });
    studentTwoToken = createTestToken({
      id: 2,
      uuid: '00000000-0000-0000-0000-000000000002',
      username: 'student_two',
      role: Role.USER,
    });
    studentThreeToken = createTestToken({
      id: 3,
      uuid: '00000000-0000-0000-0000-000000000003',
      username: 'student_three',
      role: Role.USER,
    });
    adminToken = createAdminToken({
      id: 999,
      uuid: '00000000-0000-0000-0000-000000000999',
      username: 'admin_user',
    });
  });

  beforeEach(() => {
    resetState();
  });

  afterAll(async () => {
    await app.close();
  });

  describe('Tier 1 — Happy Path Feature Coverage', () => {
    it('GET /discussions is public, filters by category/tryoutQuestionId/lessonId/search/isResolved, paginates, and excludes soft-deleted replies in _count', async () => {
      const t1 = await request(app.getHttpServer())
        .post('/discussions')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .send({
          title: 'Limit Trigonometri Dasar',
          content: 'Bagaimana menyelesaikan sin(2x)/x?',
          category: DiscussionCategory.TRYOUT_QUESTION,
          tryoutQuestionId: 10,
        })
        .expect(201);

      const t2 = await request(app.getHttpServer())
        .post('/discussions')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .send({
          title: 'Determinan Matriks 3x3',
          content: 'Pakai aturan Sarrus untuk matriks.',
          category: DiscussionCategory.COURSE_LESSON,
          lessonId: 20,
        })
        .expect(201);

      const replyActive = await request(app.getHttpServer())
        .post(`/discussions/${t1.body.id}/replies`)
        .set('Authorization', `Bearer ${studentTwoToken}`)
        .send({ content: 'Hasilnya 2.' })
        .expect(201);

      // Seed one soft-deleted reply directly to verify _count.replies excludes soft-deleted replies
      replies.push({
        id: nextReplyId++,
        uuid: 'deleted-reply-uuid',
        threadId: t1.body.id,
        authorId: 3,
        parentReplyId: null,
        content: 'Deleted spam',
        isBestAnswer: false,
        upvoteCount: 0,
        deletedAt: new Date(),
        createdAt: new Date(),
        updatedAt: new Date(),
      });

      await request(app.getHttpServer())
        .post(`/discussions/${t1.body.id}/best-answer/${replyActive.body.id}`)
        .set('Authorization', `Bearer ${studentOneToken}`)
        .expect(200);

      // Public GET without token
      const listAll = await request(app.getHttpServer())
        .get('/discussions?page=1&limit=1')
        .expect(200);
      expect(listAll.body.total).toBe(2);
      expect(listAll.body.totalPages).toBe(2);
      expect(listAll.body.data).toHaveLength(1);
      expect(listAll.body.data[0].id).toBe(t2.body.id);

      const byQuestion = await request(app.getHttpServer())
        .get(
          `/discussions?category=${DiscussionCategory.TRYOUT_QUESTION}&tryoutQuestionId=10&isResolved=true`,
        )
        .expect(200);
      expect(byQuestion.body.total).toBe(1);
      expect(byQuestion.body.data[0].id).toBe(t1.body.id);
      expect(byQuestion.body.data[0]._count.replies).toBe(1);

      const byLessonAndSearch = await request(app.getHttpServer())
        .get(
          `/discussions?category=${DiscussionCategory.COURSE_LESSON}&lessonId=20&search=Sarrus&isResolved=false`,
        )
        .expect(200);
      expect(byLessonAndSearch.body.total).toBe(1);
      expect(byLessonAndSearch.body.data[0].id).toBe(t2.body.id);
    });

    it('GET /discussions/:id increments viewCount, builds nested reply tree, promotes orphaned replies, projects non-spoiler linked entities, and maps soft-deleted entities to null', async () => {
      const tQuestion = await request(app.getHttpServer())
        .post('/discussions')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .send({
          title: 'Bahas Soal Limit',
          content: 'Bingung cara cepat.',
          category: DiscussionCategory.TRYOUT_QUESTION,
          tryoutQuestionId: 10,
        })
        .expect(201);

      const rootReply = await request(app.getHttpServer())
        .post(`/discussions/${tQuestion.body.id}/replies`)
        .set('Authorization', `Bearer ${studentTwoToken}`)
        .send({ content: 'Root reply' })
        .expect(201);

      const childReply = await request(app.getHttpServer())
        .post(`/discussions/${tQuestion.body.id}/replies`)
        .set('Authorization', `Bearer ${studentThreeToken}`)
        .send({ content: 'Nested child', parentReplyId: rootReply.body.id })
        .expect(201);

      // Seed an orphaned reply whose parentReplyId points to a soft-deleted reply
      const deletedParentId = nextReplyId++;
      replies.push({
        id: deletedParentId,
        uuid: 'soft-deleted-parent',
        threadId: tQuestion.body.id,
        authorId: 2,
        parentReplyId: null,
        content: 'Deleted parent',
        isBestAnswer: false,
        upvoteCount: 0,
        deletedAt: new Date(),
        createdAt: new Date(Date.UTC(2026, 0, 1, 0, 2, 0)),
        updatedAt: new Date(),
      });
      const orphanId = nextReplyId++;
      replies.push({
        id: orphanId,
        uuid: 'orphan-child',
        threadId: tQuestion.body.id,
        authorId: 3,
        parentReplyId: deletedParentId,
        content: 'Orphan promoted to root',
        isBestAnswer: false,
        upvoteCount: 0,
        deletedAt: null,
        createdAt: new Date(Date.UTC(2026, 0, 1, 0, 3, 0)),
        updatedAt: new Date(),
      });

      const detail1 = await request(app.getHttpServer())
        .get(`/discussions/${tQuestion.body.id}`)
        .expect(200);
      expect(detail1.body.viewCount).toBe(1);
      expect(detail1.body.lesson).toBeNull();
      expect(detail1.body.tryoutQuestion).toEqual({
        id: 10,
        uuid: '00000000-0000-0000-0000-500000000010',
        subtestId: 2,
        questionText: 'Berapakah hasil limit x->0 (sin 2x)/x?',
        imageUrl: null,
        questionType: QuestionType.MULTIPLE_CHOICE,
      });
      // Non-spoiler check: explanationText and difficultyWeight must NOT leak
      expect(detail1.body.tryoutQuestion.explanationText).toBeUndefined();
      expect(detail1.body.tryoutQuestion.difficultyWeight).toBeUndefined();

      // Nested tree + orphan promotion
      expect(detail1.body.replies).toHaveLength(2);
      expect(detail1.body.replies[0].id).toBe(rootReply.body.id);
      expect(detail1.body.replies[0].childReplies).toHaveLength(1);
      expect(detail1.body.replies[0].childReplies[0].id).toBe(
        childReply.body.id,
      );
      expect(detail1.body.replies[1].id).toBe(orphanId);

      // Soft-delete the linked tryoutQuestion -> detail returns tryoutQuestion: null & viewCount increments
      tryoutQuestions.get(10).deletedAt = new Date();
      const detail2 = await request(app.getHttpServer())
        .get(`/discussions/${tQuestion.body.id}`)
        .expect(200);
      expect(detail2.body.viewCount).toBe(2);
      expect(detail2.body.tryoutQuestion).toBeNull();

      // Also verify non-spoiler LessonMaterial projection
      const tLesson = await request(app.getHttpServer())
        .post('/discussions')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .send({
          title: 'Tanya Materi Matriks',
          content: 'Determinan 2x2',
          category: DiscussionCategory.COURSE_LESSON,
          lessonId: 20,
        })
        .expect(201);

      const lessonDetail = await request(app.getHttpServer())
        .get(`/discussions/${tLesson.body.id}`)
        .expect(200);
      expect(lessonDetail.body.lesson).toEqual({
        id: 20,
        uuid: '00000000-0000-0000-0000-600000000020',
        moduleId: 4,
        title: 'Matriks & Determinan',
        slug: 'matriks-dan-determinan',
        estimatedReadMinutes: 12,
        isPreviewFree: true,
      });
      expect(lessonDetail.body.lesson.blocks).toBeUndefined();
    });

    it('POST /discussions creates threads across all 3 categories and locks bountyCoins in wallet', async () => {
      const res = await request(app.getHttpServer())
        .post('/discussions')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .send({
          title: '  Diskusi Bounty Umum  ',
          content: '  Tolong bantu soal ini.  ',
          category: DiscussionCategory.GENERAL,
          bountyCoins: 35,
        })
        .expect(201);

      expect(res.body.title).toBe('Diskusi Bounty Umum');
      expect(res.body.content).toBe('Tolong bantu soal ini.');
      expect(res.body.bountyCoins).toBe(35);
      expect(res.body.isResolved).toBe(false);
      expect(res.body.author.profile.fullName).toBe('Student One');

      expect(wallets.get(1).balance).toBe(65);
      expect(wallets.get(1).lockedBalance).toBe(35);
    });

    it('POST /discussions/replies/:replyId/vote toggles vote on (+1 rep) and off (-1 rep) with HTTP 200', async () => {
      const thread = await request(app.getHttpServer())
        .post('/discussions')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .send({ title: 'Vote Thread', content: 'Content' })
        .expect(201);

      const reply = await request(app.getHttpServer())
        .post(`/discussions/${thread.body.id}/replies`)
        .set('Authorization', `Bearer ${studentTwoToken}`)
        .send({ content: 'Helpful answer' })
        .expect(201);

      const repBefore = profiles.get(2).reputationPoints;

      const voteOn = await request(app.getHttpServer())
        .post(`/discussions/replies/${reply.body.id}/vote`)
        .set('Authorization', `Bearer ${studentOneToken}`)
        .expect(200);
      expect(voteOn.body).toEqual({ voted: true, upvoteCount: 1 });
      expect(profiles.get(2).reputationPoints).toBe(repBefore + 1);

      const voteOff = await request(app.getHttpServer())
        .post(`/discussions/replies/${reply.body.id}/vote`)
        .set('Authorization', `Bearer ${studentOneToken}`)
        .expect(200);
      expect(voteOff.body).toEqual({ voted: false, upvoteCount: 0 });
      expect(profiles.get(2).reputationPoints).toBe(repBefore);
    });

    it('POST /discussions/:id/best-answer/:replyId resolves thread, transfers locked bounty (DEDUCTION+TOPUP), adds +15 rep, and notifies winner', async () => {
      const thread = await request(app.getHttpServer())
        .post('/discussions')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .send({
          title: 'Bounty Award Test',
          content: 'Need complete proof',
          bountyCoins: 45,
        })
        .expect(201);

      const reply = await request(app.getHttpServer())
        .post(`/discussions/${thread.body.id}/replies`)
        .set('Authorization', `Bearer ${studentTwoToken}`)
        .send({ content: 'Full mathematical proof' })
        .expect(201);

      const u2RepBefore = profiles.get(2).reputationPoints;
      const u2BalBefore = wallets.get(2).balance;

      const awardRes = await request(app.getHttpServer())
        .post(`/discussions/${thread.body.id}/best-answer/${reply.body.id}`)
        .set('Authorization', `Bearer ${studentOneToken}`)
        .expect(200);

      expect(awardRes.body).toEqual({
        message: 'Jawaban terbaik berhasil dipilih',
        threadId: thread.body.id,
        bestReplyId: reply.body.id,
        bountyCoinsAwarded: 45,
        reputationAwarded: 15,
      });

      expect(wallets.get(1).balance).toBe(55);
      expect(wallets.get(1).lockedBalance).toBe(0);
      expect(wallets.get(2).balance).toBe(u2BalBefore + 45);
      expect(profiles.get(2).reputationPoints).toBe(u2RepBefore + 15);

      expect(transactions).toHaveLength(2);
      expect(transactions.map((tx) => tx.transactionType)).toEqual([
        CoinTransactionType.DEDUCTION,
        CoinTransactionType.TOPUP,
      ]);

      const winnerNotif = notifications.find(
        (n) =>
          n.recipientId === 2 &&
          n.notificationType === NotificationType.DISCUSSION,
      );
      expect(winnerNotif).toBeDefined();
      expect(winnerNotif.title).toBe('Jawaban Terbaik Dipilih!');

      const detailAfter = await request(app.getHttpServer())
        .get(`/discussions/${thread.body.id}`)
        .expect(200);
      expect(detailAfter.body.isResolved).toBe(true);
      expect(detailAfter.body.bestReplyId).toBe(reply.body.id);
      expect(detailAfter.body.replies[0].isBestAnswer).toBe(true);
    });

    it('DELETE /discussions/:id unlocks unresolved bounty for author, returns 0 unlocked for resolved thread, and allows ADMIN moderation delete', async () => {
      // Unresolved bounty thread deleted by author -> unlocks 30 coins
      const unresolvedThread = await request(app.getHttpServer())
        .post('/discussions')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .send({
          title: 'Unresolved Bounty',
          content: 'Will delete before answer',
          bountyCoins: 30,
        })
        .expect(201);

      expect(wallets.get(1).balance).toBe(70);
      expect(wallets.get(1).lockedBalance).toBe(30);

      const delUnresolved = await request(app.getHttpServer())
        .delete(`/discussions/${unresolvedThread.body.id}`)
        .set('Authorization', `Bearer ${studentOneToken}`)
        .expect(200);

      expect(delUnresolved.body).toEqual({
        message: 'Diskusi berhasil dihapus',
        id: unresolvedThread.body.id,
        unlockedBountyCoins: 30,
      });
      expect(wallets.get(1).balance).toBe(100);
      expect(wallets.get(1).lockedBalance).toBe(0);

      // Resolved bounty thread deleted by ADMIN -> 0 unlocked coins
      const resolvedThread = await request(app.getHttpServer())
        .post('/discussions')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .send({
          title: 'Resolved Bounty',
          content: 'Already awarded',
          bountyCoins: 25,
        })
        .expect(201);

      const reply = await request(app.getHttpServer())
        .post(`/discussions/${resolvedThread.body.id}/replies`)
        .set('Authorization', `Bearer ${studentTwoToken}`)
        .send({ content: 'Correct solution' })
        .expect(201);

      await request(app.getHttpServer())
        .post(
          `/discussions/${resolvedThread.body.id}/best-answer/${reply.body.id}`,
        )
        .set('Authorization', `Bearer ${studentOneToken}`)
        .expect(200);

      const delResolvedByAdmin = await request(app.getHttpServer())
        .delete(`/discussions/${resolvedThread.body.id}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .expect(200);

      expect(delResolvedByAdmin.body).toEqual({
        message: 'Diskusi berhasil dihapus',
        id: resolvedThread.body.id,
        unlockedBountyCoins: 0,
      });

      await request(app.getHttpServer())
        .get(`/discussions/${resolvedThread.body.id}`)
        .expect(404);
    });
  });

  describe('Tier 2 — Boundary, Error Handling & Validation', () => {
    it('enforces exact category and linked-entity rules with exact Indonesian messages', async () => {
      const both = await request(app.getHttpServer())
        .post('/discussions')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .send({
          title: 'Both linked',
          content: 'Invalid',
          category: DiscussionCategory.TRYOUT_QUESTION,
          tryoutQuestionId: 10,
          lessonId: 20,
        })
        .expect(400);
      expect(both.body.message).toBe(
        'Diskusi hanya dapat ditautkan ke satu sumber (soal tryout atau materi)',
      );

      const genWithLink = await request(app.getHttpServer())
        .post('/discussions')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .send({
          title: 'General with link',
          content: 'Invalid',
          category: DiscussionCategory.GENERAL,
          tryoutQuestionId: 10,
        })
        .expect(400);
      expect(genWithLink.body.message).toBe(
        'Kategori GENERAL tidak dapat ditautkan ke soal tryout atau materi pelajaran',
      );

      const tqWithLesson = await request(app.getHttpServer())
        .post('/discussions')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .send({
          title: 'TQ with lesson',
          content: 'Invalid',
          category: DiscussionCategory.TRYOUT_QUESTION,
          lessonId: 20,
        })
        .expect(400);
      expect(tqWithLesson.body.message).toBe(
        'Kategori TRYOUT_QUESTION tidak dapat ditautkan ke materi pelajaran',
      );

      const tqMissing = await request(app.getHttpServer())
        .post('/discussions')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .send({
          title: 'TQ missing ID',
          content: 'Invalid',
          category: DiscussionCategory.TRYOUT_QUESTION,
        })
        .expect(400);
      expect(tqMissing.body.message).toBe(
        'tryoutQuestionId wajib diisi untuk kategori TRYOUT_QUESTION',
      );

      const clWithTq = await request(app.getHttpServer())
        .post('/discussions')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .send({
          title: 'CL with tq',
          content: 'Invalid',
          category: DiscussionCategory.COURSE_LESSON,
          tryoutQuestionId: 10,
        })
        .expect(400);
      expect(clWithTq.body.message).toBe(
        'Kategori COURSE_LESSON tidak dapat ditautkan ke soal tryout',
      );

      const clMissing = await request(app.getHttpServer())
        .post('/discussions')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .send({
          title: 'CL missing ID',
          content: 'Invalid',
          category: DiscussionCategory.COURSE_LESSON,
        })
        .expect(400);
      expect(clMissing.body.message).toBe(
        'lessonId wajib diisi untuk kategori COURSE_LESSON',
      );
    });

    it('returns 404 when linked TryoutQuestion or LessonMaterial is missing or soft-deleted', async () => {
      for (const questionId of [9999, 11]) {
        const res = await request(app.getHttpServer())
          .post('/discussions')
          .set('Authorization', `Bearer ${studentOneToken}`)
          .send({
            title: 'Missing Question',
            content: 'Body',
            category: DiscussionCategory.TRYOUT_QUESTION,
            tryoutQuestionId: questionId,
          })
          .expect(404);
        expect(res.body.message).toBe('Soal tryout tidak ditemukan');
      }

      for (const lessonId of [9999, 21]) {
        const res = await request(app.getHttpServer())
          .post('/discussions')
          .set('Authorization', `Bearer ${studentOneToken}`)
          .send({
            title: 'Missing Lesson',
            content: 'Body',
            category: DiscussionCategory.COURSE_LESSON,
            lessonId,
          })
          .expect(404);
        expect(res.body.message).toBe('Materi pelajaran tidak ditemukan');
      }
    });

    it('returns 400 and rolls back thread creation when wallet balance is insufficient for bounty', async () => {
      const res = await request(app.getHttpServer())
        .post('/discussions')
        .set('Authorization', `Bearer ${studentThreeToken}`)
        .send({
          title: 'Too Expensive Bounty',
          content: 'Student 3 only has 10 coins',
          bountyCoins: 50,
        })
        .expect(400);

      expect(res.body.message).toBe('Saldo koin tidak mencukupi untuk dikunci');
      expect(threads).toHaveLength(0);
      expect(wallets.get(3).balance).toBe(10);
      expect(wallets.get(3).lockedBalance).toBe(0);
    });

    it('rejects cross-thread parentReplyId, missing parentReplyId, and missing thread on reply creation', async () => {
      const t1 = await request(app.getHttpServer())
        .post('/discussions')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .send({ title: 'Thread 1', content: 'Body 1' })
        .expect(201);

      const t2 = await request(app.getHttpServer())
        .post('/discussions')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .send({ title: 'Thread 2', content: 'Body 2' })
        .expect(201);

      const rInT2 = await request(app.getHttpServer())
        .post(`/discussions/${t2.body.id}/replies`)
        .set('Authorization', `Bearer ${studentTwoToken}`)
        .send({ content: 'Reply in T2' })
        .expect(201);

      const crossRes = await request(app.getHttpServer())
        .post(`/discussions/${t1.body.id}/replies`)
        .set('Authorization', `Bearer ${studentTwoToken}`)
        .send({ content: 'Cross thread', parentReplyId: rInT2.body.id })
        .expect(400);
      expect(crossRes.body.message).toBe(
        'Balasan induk tidak berasal dari diskusi ini',
      );

      const missingParent = await request(app.getHttpServer())
        .post(`/discussions/${t1.body.id}/replies`)
        .set('Authorization', `Bearer ${studentTwoToken}`)
        .send({ content: 'Missing parent', parentReplyId: 99999 })
        .expect(404);
      expect(missingParent.body.message).toBe('Balasan induk tidak ditemukan');

      const missingThread = await request(app.getHttpServer())
        .post('/discussions/99999/replies')
        .set('Authorization', `Bearer ${studentTwoToken}`)
        .send({ content: 'Missing thread' })
        .expect(404);
      expect(missingThread.body.message).toBe('Diskusi tidak ditemukan');

      // Soft-deleted parentReplyId -> 404 'Balasan induk tidak ditemukan'
      const toDeleteParent = await request(app.getHttpServer())
        .post(`/discussions/${t1.body.id}/replies`)
        .set('Authorization', `Bearer ${studentTwoToken}`)
        .send({ content: 'Parent to soft-delete' })
        .expect(201);
      const deletedParentRow = replies.find(
        (r) => r.id === toDeleteParent.body.id,
      );
      deletedParentRow.deletedAt = new Date();

      const softDeletedParentRes = await request(app.getHttpServer())
        .post(`/discussions/${t1.body.id}/replies`)
        .set('Authorization', `Bearer ${studentOneToken}`)
        .send({
          content: 'Reply to soft-deleted parent',
          parentReplyId: toDeleteParent.body.id,
        })
        .expect(404);
      expect(softDeletedParentRes.body.message).toBe(
        'Balasan induk tidak ditemukan',
      );
    });

    it('rejects self-vote (400) and vote on non-existent/deleted reply (404)', async () => {
      const t = await request(app.getHttpServer())
        .post('/discussions')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .send({ title: 'Thread', content: 'Body' })
        .expect(201);

      const r = await request(app.getHttpServer())
        .post(`/discussions/${t.body.id}/replies`)
        .set('Authorization', `Bearer ${studentTwoToken}`)
        .send({ content: 'My own reply' })
        .expect(201);

      const selfVote = await request(app.getHttpServer())
        .post(`/discussions/replies/${r.body.id}/vote`)
        .set('Authorization', `Bearer ${studentTwoToken}`)
        .expect(400);
      expect(selfVote.body.message).toBe(
        'Tidak dapat memberikan vote pada balasan sendiri',
      );

      const missingVote = await request(app.getHttpServer())
        .post('/discussions/replies/99999/vote')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .expect(404);
      expect(missingVote.body.message).toBe('Balasan diskusi tidak ditemukan');
    });

    it('enforces best-answer authorization (403), self-answer prohibition (400), cross-thread check (400), and already-resolved rejection (400)', async () => {
      const t1 = await request(app.getHttpServer())
        .post('/discussions')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .send({ title: 'T1', content: 'Body' })
        .expect(201);

      const t2 = await request(app.getHttpServer())
        .post('/discussions')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .send({ title: 'T2', content: 'Body' })
        .expect(201);

      const selfReply = await request(app.getHttpServer())
        .post(`/discussions/${t1.body.id}/replies`)
        .set('Authorization', `Bearer ${studentOneToken}`)
        .send({ content: 'Author reply' })
        .expect(201);

      const u2Reply = await request(app.getHttpServer())
        .post(`/discussions/${t1.body.id}/replies`)
        .set('Authorization', `Bearer ${studentTwoToken}`)
        .send({ content: 'User 2 reply' })
        .expect(201);

      const u3Reply = await request(app.getHttpServer())
        .post(`/discussions/${t1.body.id}/replies`)
        .set('Authorization', `Bearer ${studentThreeToken}`)
        .send({ content: 'User 3 reply' })
        .expect(201);

      const otherThreadReply = await request(app.getHttpServer())
        .post(`/discussions/${t2.body.id}/replies`)
        .set('Authorization', `Bearer ${studentTwoToken}`)
        .send({ content: 'Reply in T2' })
        .expect(201);

      const nonAuthor = await request(app.getHttpServer())
        .post(`/discussions/${t1.body.id}/best-answer/${u2Reply.body.id}`)
        .set('Authorization', `Bearer ${studentTwoToken}`)
        .expect(403);
      expect(nonAuthor.body.message).toBe(
        'Hanya pemilik diskusi yang dapat memilih jawaban terbaik',
      );

      const selfBest = await request(app.getHttpServer())
        .post(`/discussions/${t1.body.id}/best-answer/${selfReply.body.id}`)
        .set('Authorization', `Bearer ${studentOneToken}`)
        .expect(400);
      expect(selfBest.body.message).toBe(
        'Tidak dapat memilih balasan sendiri sebagai jawaban terbaik',
      );

      const crossReply = await request(app.getHttpServer())
        .post(
          `/discussions/${t1.body.id}/best-answer/${otherThreadReply.body.id}`,
        )
        .set('Authorization', `Bearer ${studentOneToken}`)
        .expect(400);
      expect(crossReply.body.message).toBe(
        'Balasan tidak berasal dari diskusi ini',
      );

      await request(app.getHttpServer())
        .post(`/discussions/${t1.body.id}/best-answer/${u2Reply.body.id}`)
        .set('Authorization', `Bearer ${studentOneToken}`)
        .expect(200);

      const alreadyResolved = await request(app.getHttpServer())
        .post(`/discussions/${t1.body.id}/best-answer/${u3Reply.body.id}`)
        .set('Authorization', `Bearer ${studentOneToken}`)
        .expect(400);
      expect(alreadyResolved.body.message).toBe(
        'Diskusi sudah memiliki jawaban terbaik atau telah dihapus',
      );

      // Soft-deleted replyId in selectBestAnswer -> 404 'Balasan diskusi tidak ditemukan'
      const t3 = await request(app.getHttpServer())
        .post('/discussions')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .send({ title: 'T3', content: 'Body' })
        .expect(201);
      const rToSoftDelete = await request(app.getHttpServer())
        .post(`/discussions/${t3.body.id}/replies`)
        .set('Authorization', `Bearer ${studentTwoToken}`)
        .send({ content: 'Reply deleted before best answer' })
        .expect(201);
      replies.find((r) => r.id === rToSoftDelete.body.id).deletedAt =
        new Date();

      const deletedBestRes = await request(app.getHttpServer())
        .post(`/discussions/${t3.body.id}/best-answer/${rToSoftDelete.body.id}`)
        .set('Authorization', `Bearer ${studentOneToken}`)
        .expect(404);
      expect(deletedBestRes.body.message).toBe(
        'Balasan diskusi tidak ditemukan',
      );
    });

    it('auto-creates winner CoinWallet when winner has no wallet row yet during selectBestAnswer', async () => {
      wallets.delete(3);

      const t = await request(app.getHttpServer())
        .post('/discussions')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .send({
          title: 'Bounty For Walletless Winner',
          content: 'Winner has no wallet row yet',
          bountyCoins: 30,
        })
        .expect(201);

      const r = await request(app.getHttpServer())
        .post(`/discussions/${t.body.id}/replies`)
        .set('Authorization', `Bearer ${studentThreeToken}`)
        .send({ content: 'Answer from walletless user' })
        .expect(201);

      const res = await request(app.getHttpServer())
        .post(`/discussions/${t.body.id}/best-answer/${r.body.id}`)
        .set('Authorization', `Bearer ${studentOneToken}`)
        .expect(200);

      expect(res.body.bountyCoinsAwarded).toBe(30);
      expect(wallets.get(3)?.balance).toBe(30);
    });

    it('rejects DELETE /discussions/:id from non-author non-ADMIN (403) and returns 404 for already deleted', async () => {
      const t = await request(app.getHttpServer())
        .post('/discussions')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .send({ title: 'Protected Thread', content: 'Body' })
        .expect(201);

      const forbidden = await request(app.getHttpServer())
        .delete(`/discussions/${t.body.id}`)
        .set('Authorization', `Bearer ${studentTwoToken}`)
        .expect(403);
      expect(forbidden.body.message).toBe(
        'Anda tidak memiliki akses untuk menghapus diskusi ini',
      );

      await request(app.getHttpServer())
        .delete(`/discussions/${t.body.id}`)
        .set('Authorization', `Bearer ${studentOneToken}`)
        .expect(200);

      const notFoundAgain = await request(app.getHttpServer())
        .delete(`/discussions/${t.body.id}`)
        .set('Authorization', `Bearer ${studentOneToken}`)
        .expect(404);
      expect(notFoundAgain.body.message).toBe('Diskusi tidak ditemukan');
    });

    it('enforces JWT auth (401) on all mutating discussion endpoints', async () => {
      await request(app.getHttpServer())
        .post('/discussions')
        .send({ title: 'No Auth', content: 'Body' })
        .expect(401);
      await request(app.getHttpServer())
        .post('/discussions/1/replies')
        .send({ content: 'No Auth' })
        .expect(401);
      await request(app.getHttpServer())
        .post('/discussions/replies/1/vote')
        .expect(401);
      await request(app.getHttpServer())
        .post('/discussions/1/best-answer/1')
        .expect(401);
      await request(app.getHttpServer()).delete('/discussions/1').expect(401);
    });

    it('validates DTOs (forbidNonWhitelisted, title > 191, non-int IDs, negative bounty) and ParseIntPipe 400 vs 404', async () => {
      // forbidNonWhitelisted
      await request(app.getHttpServer())
        .post('/discussions')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .send({
          title: 'Valid',
          content: 'Valid',
          unexpectedField: 'forbidden',
        })
        .expect(400);

      // title > 191
      const tooLong = await request(app.getHttpServer())
        .post('/discussions')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .send({ title: 'a'.repeat(192), content: 'Valid' })
        .expect(400);
      expect(tooLong.body.message).toContain('Judul diskusi maksimal 191 karakter');

      // blank title/content
      await request(app.getHttpServer())
        .post('/discussions')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .send({ title: '   ', content: 'Valid' })
        .expect(400);

      // string bountyCoins, negative bountyCoins, string tryoutQuestionId
      await request(app.getHttpServer())
        .post('/discussions')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .send({ title: 'Valid', content: 'Valid', bountyCoins: '10' })
        .expect(400);
      await request(app.getHttpServer())
        .post('/discussions')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .send({ title: 'Valid', content: 'Valid', bountyCoins: -1 })
        .expect(400);
      await request(app.getHttpServer())
        .post('/discussions')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .send({
          title: 'Valid',
          content: 'Valid',
          bountyCoins: 3_000_000_000,
        })
        .expect(400);
      await request(app.getHttpServer())
        .post('/discussions')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .send({
          title: 'Valid',
          content: 'Valid',
          category: DiscussionCategory.TRYOUT_QUESTION,
          tryoutQuestionId: '10',
        })
        .expect(400);

      // ParseIntPipe 400 vs 404
      await request(app.getHttpServer()).get('/discussions/abc').expect(400);
      await request(app.getHttpServer()).get('/discussions/0').expect(404);
      await request(app.getHttpServer()).get('/discussions/-1').expect(404);
    });

    it('handles QueryDiscussionDto limit clamping to 100, blank query defaults, and rejects invalid query params', async () => {
      const clamped = await request(app.getHttpServer())
        .get('/discussions?limit=500&category=&isResolved=&page=&search=')
        .expect(200);
      expect(clamped.body.limit).toBe(100);
      expect(clamped.body.page).toBe(1);

      for (const badQuery of [
        '/discussions?isResolved=invalid',
        '/discussions?page=0',
        '/discussions?page=999999999999999999',
        '/discussions?limit=0',
        '/discussions?limit=99999999999999999999',
        '/discussions?tryoutQuestionId=99999999999999999999',
        '/discussions?lessonId=99999999999999999999',
        '/discussions?category=INVALID_CAT',
        '/discussions?unknownKey=1',
      ]) {
        await request(app.getHttpServer()).get(badQuery).expect(400);
      }

      await request(app.getHttpServer())
        .get('/discussions?page=999999')
        .expect(200);
    });
  });

  describe('Tier 4 — Real-World Bounty Lifecycle & Coin Conservation Scenario', () => {
    it('allows author to cancel unresolved bounty thread, reclaim coins, and repost linked CBT TryoutQuestion bounty thread', async () => {
      // Student 1 starts with 100 coins
      const draftThread = await request(app.getHttpServer())
        .post('/discussions')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .send({
          title: 'Salah kategori bounty',
          content: 'Akan dipindah ke soal tryout.',
          bountyCoins: 80,
        })
        .expect(201);
      expect(wallets.get(1).balance).toBe(20);
      expect(wallets.get(1).lockedBalance).toBe(80);

      // Cannot create another 80-coin thread yet
      await request(app.getHttpServer())
        .post('/discussions')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .send({
          title: 'Thread kedua sebelum hapus',
          content: 'Saldo tinggal 20',
          bountyCoins: 80,
        })
        .expect(400);

      // Delete first thread -> unlocks 80 coins
      const delRes = await request(app.getHttpServer())
        .delete(`/discussions/${draftThread.body.id}`)
        .set('Authorization', `Bearer ${studentOneToken}`)
        .expect(200);
      expect(delRes.body.unlockedBountyCoins).toBe(80);
      expect(wallets.get(1).balance).toBe(100);
      expect(wallets.get(1).lockedBalance).toBe(0);

      // Now repost on TryoutQuestion 10 with 80 bounty coins
      const cbtThread = await request(app.getHttpServer())
        .post('/discussions')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .send({
          title: 'Pembahasan Limit Soal #10',
          content: 'Bantu jelaskan langkah substitusi.',
          category: DiscussionCategory.TRYOUT_QUESTION,
          tryoutQuestionId: 10,
          bountyCoins: 80,
        })
        .expect(201);

      const reply = await request(app.getHttpServer())
        .post(`/discussions/${cbtThread.body.id}/replies`)
        .set('Authorization', `Bearer ${studentTwoToken}`)
        .send({ content: 'Kalikan 2/2 sehingga muncul limit dasar = 2.' })
        .expect(201);

      await request(app.getHttpServer())
        .post(`/discussions/replies/${reply.body.id}/vote`)
        .set('Authorization', `Bearer ${studentThreeToken}`)
        .expect(200);

      await request(app.getHttpServer())
        .post(
          `/discussions/${cbtThread.body.id}/best-answer/${reply.body.id}`,
        )
        .set('Authorization', `Bearer ${studentOneToken}`)
        .expect(200);

      // Conservation invariant: Student 1 (100 - 80 = 20) + Student 2 (40 + 80 = 120) = 140
      expect(wallets.get(1).balance).toBe(20);
      expect(wallets.get(1).lockedBalance).toBe(0);
      expect(wallets.get(2).balance).toBe(120);
      // Student 2 reputation: initial 20 + 1 (upvote) + 15 (best answer) = 36
      expect(profiles.get(2).reputationPoints).toBe(36);
    });
  });
});
