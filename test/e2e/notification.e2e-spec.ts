import { describe, it, expect, beforeAll, afterAll, beforeEach } from 'vitest';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { createTestApp } from '../helpers/test-app.helper.js';
import { createTestToken } from '../helpers/auth.helper.js';
import {
  DiscussionCategory,
  NotificationType,
  Role,
} from '../../src/generated/prisma/enums.js';

interface MockNotification {
  id: number;
  uuid: string;
  recipientId: number;
  title: string;
  message: string;
  notificationType: NotificationType;
  targetUrl: string | null;
  isRead: boolean;
  readAt: Date | null;
  createdAt: Date;
}

describe('Notification E2E Suite (Tiers 1-4)', () => {
  let app: INestApplication;
  let studentOneToken: string;
  let studentTwoToken: string;

  let notifications: MockNotification[];
  let nextNotificationId: number;
  let threads: any[];
  let nextThreadId: number;
  let replies: any[];
  let nextReplyId: number;
  let profiles: Map<number, any>;
  let wallets: Map<number, any>;
  let transactions: any[];

  const users = new Map<number, any>([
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
  ]);

  function resetState() {
    notifications = [];
    nextNotificationId = 1;
    threads = [];
    nextThreadId = 1;
    replies = [];
    nextReplyId = 1;
    transactions = [];

    profiles = new Map<number, any>([
      [
        1,
        {
          id: 1,
          userId: 1,
          fullName: 'Student One',
          avatarUrl: null,
          reputationPoints: 10,
        },
      ],
      [
        2,
        {
          id: 2,
          userId: 2,
          fullName: 'Student Two',
          avatarUrl: 'https://cdn.example.com/u2.png',
          reputationPoints: 20,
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
          balance: 200,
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
          balance: 50,
          lockedBalance: 0,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
    ]);
  }

  function seedNotification(
    overrides: Partial<MockNotification> & { recipientId: number },
  ): MockNotification {
    const id = nextNotificationId++;
    const record: MockNotification = {
      id,
      uuid: `00000000-0000-0000-0000-900000000${String(id).padStart(3, '0')}`,
      recipientId: overrides.recipientId,
      title: overrides.title ?? `Notifikasi #${id}`,
      message: overrides.message ?? `Pesan notifikasi #${id}`,
      notificationType: overrides.notificationType ?? NotificationType.SYSTEM,
      targetUrl: overrides.targetUrl ?? null,
      isRead: overrides.isRead ?? false,
      readAt: overrides.readAt ?? null,
      createdAt:
        overrides.createdAt ?? new Date(Date.UTC(2026, 0, 1, 0, 0, id)),
    };
    notifications.push(record);
    return record;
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

  function createStatefulMockPrisma() {
    const mock: any = {
      $connect: async () => {},
      $disconnect: async () => {},
      $queryRaw: async () => [{ id: 1 }],
      $transaction: async (cbOrArr: any) => {
        if (typeof cbOrArr === 'function') {
          return cbOrArr(mock);
        }
        return Promise.all(cbOrArr);
      },
      userNotification: {
        create: async ({ data }: any) => {
          return seedNotification({
            recipientId: data.recipientId,
            title: data.title,
            message: data.message,
            notificationType: data.notificationType,
            targetUrl: data.targetUrl ?? null,
          });
        },
        findMany: async ({ where, skip = 0, take = 20, orderBy }: any) => {
          let rows = notifications.filter((n) => {
            if (
              where?.recipientId !== undefined &&
              n.recipientId !== where.recipientId
            ) {
              return false;
            }
            if (where?.isRead !== undefined && n.isRead !== where.isRead) {
              return false;
            }
            return true;
          });
          if (orderBy?.createdAt === 'desc') {
            rows = [...rows].sort(
              (a, b) => b.createdAt.getTime() - a.createdAt.getTime(),
            );
          }
          return rows.slice(skip, skip + take).map((row) => ({ ...row }));
        },
        count: async ({ where }: any) => {
          return notifications.filter((n) => {
            if (
              where?.recipientId !== undefined &&
              n.recipientId !== where.recipientId
            ) {
              return false;
            }
            if (where?.isRead !== undefined && n.isRead !== where.isRead) {
              return false;
            }
            return true;
          }).length;
        },
        findUnique: async ({ where }: any) => {
          const found = notifications.find((n) => n.id === where?.id);
          return found ? { ...found } : null;
        },
        update: async ({ where, data }: any) => {
          const found = notifications.find((n) => n.id === where?.id);
          if (!found) {
            throw new Error('Notification not found');
          }
          Object.assign(found, data);
          return { ...found };
        },
        updateMany: async ({ where, data }: any) => {
          let count = 0;
          for (const item of notifications) {
            if (
              (where?.recipientId === undefined ||
                item.recipientId === where.recipientId) &&
              (where?.isRead === undefined || item.isRead === where.isRead)
            ) {
              Object.assign(item, data);
              count++;
            }
          }
          return { count };
        },
      },
      userProfile: {
        findUnique: async ({ where }: any) => {
          return profiles.get(where?.userId) ?? null;
        },
        update: async ({ where, data }: any) => {
          const profile = profiles.get(where?.userId);
          if (data?.reputationPoints?.increment !== undefined) {
            profile.reputationPoints += data.reputationPoints.increment;
          }
          return { ...profile };
        },
      },
      coinWallet: {
        upsert: async ({ where }: any) => {
          let wallet = wallets.get(where?.userId);
          if (!wallet) {
            wallet = {
              id: wallets.size + 1,
              uuid: `00000000-0000-0000-0000-10000000000${wallets.size + 1}`,
              userId: where.userId,
              balance: 0,
              lockedBalance: 0,
              createdAt: new Date(),
              updatedAt: new Date(),
            };
            wallets.set(where.userId, wallet);
          }
          return { ...wallet };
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
            id: transactions.length + 1,
            uuid: `tx-${transactions.length + 1}`,
            ...data,
            createdAt: new Date(),
          };
          transactions.push(row);
          return row;
        },
      },
      discussionThread: {
        create: async ({ data }: any) => {
          const id = nextThreadId++;
          const now = new Date();
          const thread = {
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
          threads.push(thread);
          return { ...thread, author: attachAuthor(thread.authorId) };
        },
        findUnique: async ({ where }: any) => {
          const t = threads.find((item) => item.id === where?.id);
          return t ? { ...t } : null;
        },
        updateMany: async ({ where, data }: any) => {
          let count = 0;
          for (const t of threads) {
            if (where?.id !== undefined && t.id !== where.id) continue;
            if (where?.isResolved !== undefined && t.isResolved !== where.isResolved) {
              continue;
            }
            if (where?.deletedAt === null && t.deletedAt !== null) continue;
            Object.assign(t, data);
            count++;
          }
          return { count };
        },
      },
      discussionReply: {
        create: async ({ data }: any) => {
          const id = nextReplyId++;
          const now = new Date();
          const reply = {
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
          replies.push(reply);
          return { ...reply, author: attachAuthor(reply.authorId) };
        },
        findUnique: async ({ where }: any) => {
          const r = replies.find((item) => item.id === where?.id);
          return r ? { ...r } : null;
        },
        update: async ({ where, data }: any) => {
          const r = replies.find((item) => item.id === where?.id);
          Object.assign(r, data);
          return { ...r };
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
  });

  beforeEach(() => {
    resetState();
  });

  afterAll(async () => {
    await app.close();
  });

  describe('Tier 1 — Happy Path Feature Coverage', () => {
    it('GET /notifications returns paginated user notifications ordered by createdAt desc and isolated by recipientId', async () => {
      seedNotification({
        recipientId: 1,
        title: 'Oldest',
        createdAt: new Date('2026-01-01T00:00:01Z'),
      });
      seedNotification({
        recipientId: 1,
        title: 'Middle',
        createdAt: new Date('2026-01-01T00:00:02Z'),
      });
      seedNotification({
        recipientId: 1,
        title: 'Newest',
        createdAt: new Date('2026-01-01T00:00:03Z'),
      });
      seedNotification({
        recipientId: 2,
        title: 'Other User Notif',
        createdAt: new Date('2026-01-01T00:00:04Z'),
      });

      const page1 = await request(app.getHttpServer())
        .get('/notifications?page=1&limit=2')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .expect(200);

      expect(page1.body.total).toBe(3);
      expect(page1.body.page).toBe(1);
      expect(page1.body.limit).toBe(2);
      expect(page1.body.totalPages).toBe(2);
      expect(page1.body.data).toHaveLength(2);
      expect(page1.body.data[0].title).toBe('Newest');
      expect(page1.body.data[1].title).toBe('Middle');

      const page2 = await request(app.getHttpServer())
        .get('/notifications?page=2&limit=2')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .expect(200);

      expect(page2.body.data).toHaveLength(1);
      expect(page2.body.data[0].title).toBe('Oldest');
    });

    it('GET /notifications supports unreadOnly=true and unreadOnly=false filters', async () => {
      seedNotification({ recipientId: 1, title: 'Unread 1', isRead: false });
      seedNotification({
        recipientId: 1,
        title: 'Already Read',
        isRead: true,
        readAt: new Date('2026-01-01T01:00:00Z'),
      });
      seedNotification({ recipientId: 1, title: 'Unread 2', isRead: false });

      const unreadRes = await request(app.getHttpServer())
        .get('/notifications?unreadOnly=true')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .expect(200);

      expect(unreadRes.body.total).toBe(2);
      expect(unreadRes.body.data.every((item: any) => item.isRead === false)).toBe(
        true,
      );

      const allRes = await request(app.getHttpServer())
        .get('/notifications?unreadOnly=false')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .expect(200);

      expect(allRes.body.total).toBe(3);
    });

    it('GET /notifications/unread-count returns exact unread count for authenticated user', async () => {
      seedNotification({ recipientId: 1, isRead: false });
      seedNotification({ recipientId: 1, isRead: false });
      seedNotification({
        recipientId: 1,
        isRead: true,
        readAt: new Date('2026-01-01T01:00:00Z'),
      });
      seedNotification({ recipientId: 2, isRead: false });

      const res = await request(app.getHttpServer())
        .get('/notifications/unread-count')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .expect(200);

      expect(res.body).toEqual({ unreadCount: 2 });
    });

    it('PATCH /notifications/:id/read marks owned notification as read and updates unread count', async () => {
      const n1 = seedNotification({ recipientId: 1, isRead: false });
      seedNotification({ recipientId: 1, isRead: false });

      const patchRes = await request(app.getHttpServer())
        .patch(`/notifications/${n1.id}/read`)
        .set('Authorization', `Bearer ${studentOneToken}`)
        .expect(200);

      expect(patchRes.body.id).toBe(n1.id);
      expect(patchRes.body.isRead).toBe(true);
      expect(typeof patchRes.body.readAt).toBe('string');

      const countRes = await request(app.getHttpServer())
        .get('/notifications/unread-count')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .expect(200);

      expect(countRes.body).toEqual({ unreadCount: 1 });
    });

    it('PATCH /notifications/read-all marks all unread notifications for current user without touching others', async () => {
      seedNotification({ recipientId: 1, isRead: false });
      seedNotification({ recipientId: 1, isRead: false });
      seedNotification({
        recipientId: 1,
        isRead: true,
        readAt: new Date('2026-01-01T01:00:00Z'),
      });
      seedNotification({ recipientId: 2, isRead: false });

      const res = await request(app.getHttpServer())
        .patch('/notifications/read-all')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .expect(200);

      expect(res.body).toEqual({
        message: 'Semua notifikasi ditandai telah dibaca',
        updatedCount: 2,
      });

      const u1Count = await request(app.getHttpServer())
        .get('/notifications/unread-count')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .expect(200);
      expect(u1Count.body).toEqual({ unreadCount: 0 });

      const u2Count = await request(app.getHttpServer())
        .get('/notifications/unread-count')
        .set('Authorization', `Bearer ${studentTwoToken}`)
        .expect(200);
      expect(u2Count.body).toEqual({ unreadCount: 1 });
    });

    it('POST /discussions/:id/replies triggers DISCUSSION notification for thread author, and self-reply does not notify', async () => {
      const threadRes = await request(app.getHttpServer())
        .post('/discussions')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .send({
          title: 'Cara cepat integral parsial?',
          content: 'Mohon penjelasan rumus TANZALIN.',
          category: DiscussionCategory.GENERAL,
        })
        .expect(201);

      const threadId = threadRes.body.id;

      // Self-reply -> no notification
      await request(app.getHttpServer())
        .post(`/discussions/${threadId}/replies`)
        .set('Authorization', `Bearer ${studentOneToken}`)
        .send({ content: 'Tambahan konteks dari penulis.' })
        .expect(201);

      const countAfterSelf = await request(app.getHttpServer())
        .get('/notifications/unread-count')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .expect(200);
      expect(countAfterSelf.body.unreadCount).toBe(0);

      // Reply by studentTwo -> notifies studentOne
      await request(app.getHttpServer())
        .post(`/discussions/${threadId}/replies`)
        .set('Authorization', `Bearer ${studentTwoToken}`)
        .send({ content: 'Gunakan metode tabular u dan dv.' })
        .expect(201);

      const listRes = await request(app.getHttpServer())
        .get('/notifications')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .expect(200);

      expect(listRes.body.total).toBe(1);
      expect(listRes.body.data[0]).toMatchObject({
        recipientId: 1,
        title: 'Balasan Baru di Diskusi Anda',
        message: 'Seseorang membalas diskusi "Cara cepat integral parsial?"',
        notificationType: NotificationType.DISCUSSION,
        targetUrl: `/discussions/${threadId}`,
        isRead: false,
      });
    });

    it('POST /discussions/:id/best-answer/:replyId notifies winning answerer for bounty and non-bounty threads', async () => {
      const bountyThreadRes = await request(app.getHttpServer())
        .post('/discussions')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .send({
          title: 'Soal Peluang Kombinasi',
          content: 'Butuh langkah detail.',
          category: DiscussionCategory.GENERAL,
          bountyCoins: 30,
        })
        .expect(201);

      const bountyReplyRes = await request(app.getHttpServer())
        .post(`/discussions/${bountyThreadRes.body.id}/replies`)
        .set('Authorization', `Bearer ${studentTwoToken}`)
        .send({ content: 'Pakai C(n, r).' })
        .expect(201);

      await request(app.getHttpServer())
        .post(
          `/discussions/${bountyThreadRes.body.id}/best-answer/${bountyReplyRes.body.id}`,
        )
        .set('Authorization', `Bearer ${studentOneToken}`)
        .expect(200);

      const freeThreadRes = await request(app.getHttpServer())
        .post('/discussions')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .send({
          title: 'Diskusi Tanpa Bounty',
          content: 'Apa jadwal UTBK?',
          category: DiscussionCategory.GENERAL,
        })
        .expect(201);

      const freeReplyRes = await request(app.getHttpServer())
        .post(`/discussions/${freeThreadRes.body.id}/replies`)
        .set('Authorization', `Bearer ${studentTwoToken}`)
        .send({ content: 'Gelombang 1 bulan Mei.' })
        .expect(201);

      await request(app.getHttpServer())
        .post(
          `/discussions/${freeThreadRes.body.id}/best-answer/${freeReplyRes.body.id}`,
        )
        .set('Authorization', `Bearer ${studentOneToken}`)
        .expect(200);

      const u2Notifs = await request(app.getHttpServer())
        .get('/notifications')
        .set('Authorization', `Bearer ${studentTwoToken}`)
        .expect(200);

      expect(u2Notifs.body.total).toBe(2);
      const messages = u2Notifs.body.data.map((n: any) => n.message);
      expect(messages).toContain(
        'Balasan Anda dipilih sebagai jawaban terbaik di "Soal Peluang Kombinasi" dan menerima 30 koin bounty',
      );
      expect(messages).toContain(
        'Balasan Anda dipilih sebagai jawaban terbaik di "Diskusi Tanpa Bounty"',
      );
    });
  });

  describe('Tier 2 — Boundary, Error Handling & Validation', () => {
    it('returns 401 when JWT token is missing or invalid across notification endpoints', async () => {
      const noTokenList = await request(app.getHttpServer())
        .get('/notifications')
        .expect(401);
      expect(noTokenList.body.message).toBe('Token autentikasi tidak ditemukan');

      const badTokenCount = await request(app.getHttpServer())
        .get('/notifications/unread-count')
        .set('Authorization', 'Bearer invalid.jwt.token')
        .expect(401);
      expect(badTokenCount.body.message).toBe(
        'Token tidak valid atau telah kedaluwarsa',
      );

      await request(app.getHttpServer())
        .patch('/notifications/1/read')
        .expect(401);

      await request(app.getHttpServer())
        .patch('/notifications/read-all')
        .set('Authorization', 'Basic abc')
        .expect(401);
    });

    it('returns 403 when non-owner tries to mark another user notification as read (even if already read)', async () => {
      const unreadOwnedByU2 = seedNotification({ recipientId: 2, isRead: false });
      const readOwnedByU2 = seedNotification({
        recipientId: 2,
        isRead: true,
        readAt: new Date('2026-01-01T02:00:00Z'),
      });

      const res1 = await request(app.getHttpServer())
        .patch(`/notifications/${unreadOwnedByU2.id}/read`)
        .set('Authorization', `Bearer ${studentOneToken}`)
        .expect(403);
      expect(res1.body.message).toBe(
        'Anda tidak memiliki akses ke notifikasi ini',
      );

      const res2 = await request(app.getHttpServer())
        .patch(`/notifications/${readOwnedByU2.id}/read`)
        .set('Authorization', `Bearer ${studentOneToken}`)
        .expect(403);
      expect(res2.body.message).toBe(
        'Anda tidak memiliki akses ke notifikasi ini',
      );
    });

    it('returns 404 for missing notification ID, 0, and -1', async () => {
      for (const id of [99999, 0, -1]) {
        const res = await request(app.getHttpServer())
          .patch(`/notifications/${id}/read`)
          .set('Authorization', `Bearer ${studentOneToken}`)
          .expect(404);
        expect(res.body.message).toBe('Notifikasi tidak ditemukan');
      }
    });

    it('PATCH /notifications/:id/read is idempotent and preserves original readAt', async () => {
      const originalReadAt = new Date('2026-02-01T10:30:00.000Z');
      const notif = seedNotification({
        recipientId: 1,
        isRead: true,
        readAt: originalReadAt,
      });

      const res = await request(app.getHttpServer())
        .patch(`/notifications/${notif.id}/read`)
        .set('Authorization', `Bearer ${studentOneToken}`)
        .expect(200);

      expect(res.body.isRead).toBe(true);
      expect(res.body.readAt).toBe(originalReadAt.toISOString());
    });

    it('returns 400 on ParseIntPipe failure for non-numeric :id', async () => {
      await request(app.getHttpServer())
        .patch('/notifications/abc/read')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .expect(400);

      await request(app.getHttpServer())
        .patch('/notifications/1.5/read')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .expect(400);
    });

    it('normalizes blank QueryNotificationDto params to defaults and returns 400 for invalid/boolean/overflow params', async () => {
      seedNotification({ recipientId: 1 });

      const blankRes = await request(app.getHttpServer())
        .get('/notifications?unreadOnly=&page=&limit=')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .expect(200);
      expect(blankRes.body.page).toBe(1);
      expect(blankRes.body.limit).toBe(20);
      expect(blankRes.body.total).toBe(1);

      const invalidQueries = [
        '/notifications?unreadOnly=invalid',
        '/notifications?unreadOnly=TRUE',
        '/notifications?unreadOnly=1',
        '/notifications?page=0',
        '/notifications?page=-1',
        '/notifications?page=999999999999999999',
        '/notifications?page=true',
        '/notifications?limit=0',
        '/notifications?limit=-5',
        '/notifications?limit=abc',
        '/notifications?limit=true',
        '/notifications?limit=99999999999999999999',
        '/notifications?unknownParam=1',
      ];

      for (const path of invalidQueries) {
        await request(app.getHttpServer())
          .get(path)
          .set('Authorization', `Bearer ${studentOneToken}`)
          .expect(400);
      }
    });

    it('clamps GET /notifications?limit=500 to 100 and returns 200', async () => {
      seedNotification({ recipientId: 1 });

      const res = await request(app.getHttpServer())
        .get('/notifications?limit=500')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .expect(200);

      expect(res.body.limit).toBe(100);
      expect(res.body.total).toBe(1);
    });

    it('PATCH /notifications/read-all returns updatedCount 0 when user has no unread notifications', async () => {
      seedNotification({
        recipientId: 1,
        isRead: true,
        readAt: new Date('2026-01-01T00:00:00Z'),
      });

      const res = await request(app.getHttpServer())
        .patch('/notifications/read-all')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .expect(200);

      expect(res.body).toEqual({
        message: 'Semua notifikasi ditandai telah dibaca',
        updatedCount: 0,
      });
    });
  });

  describe('Tier 3/4 — Real-World Notification Lifecycle Scenario', () => {
    it('tracks unread badge across discussion replies, best-answer award, partial mark read, and read-all', async () => {
      const threadRes = await request(app.getHttpServer())
        .post('/discussions')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .send({
          title: 'Strategi SNBT Penalaran Umum',
          content: 'Bagaimana membagi waktu per soal?',
          bountyCoins: 25,
        })
        .expect(201);

      const replyRes = await request(app.getHttpServer())
        .post(`/discussions/${threadRes.body.id}/replies`)
        .set('Authorization', `Bearer ${studentTwoToken}`)
        .send({ content: 'Alokasikan 60 detik maksimal per soal.' })
        .expect(201);

      const u1UnreadBefore = await request(app.getHttpServer())
        .get('/notifications/unread-count')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .expect(200);
      expect(u1UnreadBefore.body.unreadCount).toBe(1);

      const u1List = await request(app.getHttpServer())
        .get('/notifications?unreadOnly=true')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .expect(200);
      expect(u1List.body.data).toHaveLength(1);

      await request(app.getHttpServer())
        .patch(`/notifications/${u1List.body.data[0].id}/read`)
        .set('Authorization', `Bearer ${studentOneToken}`)
        .expect(200);

      await request(app.getHttpServer())
        .post(
          `/discussions/${threadRes.body.id}/best-answer/${replyRes.body.id}`,
        )
        .set('Authorization', `Bearer ${studentOneToken}`)
        .expect(200);

      const u2Unread = await request(app.getHttpServer())
        .get('/notifications/unread-count')
        .set('Authorization', `Bearer ${studentTwoToken}`)
        .expect(200);
      expect(u2Unread.body.unreadCount).toBe(1);

      const u2ReadAll = await request(app.getHttpServer())
        .patch('/notifications/read-all')
        .set('Authorization', `Bearer ${studentTwoToken}`)
        .expect(200);
      expect(u2ReadAll.body.updatedCount).toBe(1);

      const u2UnreadAfter = await request(app.getHttpServer())
        .get('/notifications/unread-count')
        .set('Authorization', `Bearer ${studentTwoToken}`)
        .expect(200);
      expect(u2UnreadAfter.body.unreadCount).toBe(0);
    });
  });
});
