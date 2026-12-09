import { describe, it, expect, beforeAll, afterAll, vi } from 'vitest';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { createTestApp } from '../helpers/test-app.helper.js';
import { createTestToken, createAdminToken } from '../helpers/auth.helper.js';
import { NotificationService } from '../../src/notification/notification.service.js';
import { PrismaService } from '../../src/prisma/prisma.service.js';
import {
  CoinTransactionType,
  DiscussionCategory,
  LessonBlockType,
  NotificationType,
  Role,
} from '../../src/generated/prisma/enums.js';

interface SeededUser {
  id: number;
  uuid: string;
  username: string;
  role: Role;
  token: string;
}

describe('Forensic Concurrency & Live-MySQL Scenarios E2E Suite (Tiers 3 & 4)', () => {
  let app: INestApplication;
  let prisma: PrismaService;

  const runPrefix = `e2e_fc_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  let userSeq = 0;

  // Global cleanup trackers in case an individual test throws mid-execution
  const trackedUserIds = new Set<number>();
  const trackedProgramIds = new Set<number>();
  const trackedCourseIds = new Set<number>();

  async function seedUser(options?: {
    balance?: number;
    lockedBalance?: number;
    reputationPoints?: number;
    role?: Role;
    withoutWallet?: boolean;
  }): Promise<SeededUser> {
    userSeq++;
    const tag = `${runPrefix}_u${userSeq}`;
    const role = options?.role ?? Role.USER;
    const created = await prisma.user.create({
      data: {
        username: tag,
        email: `${tag}@test.local`,
        passwordHash: 'e2e_not_used_jwt_only',
        role,
        profile: {
          create: {
            fullName: `Forensic User ${userSeq}`,
            reputationPoints: options?.reputationPoints ?? 0,
          },
        },
        ...(options?.withoutWallet
          ? {}
          : {
              wallet: {
                create: {
                  balance: options?.balance ?? 0,
                  lockedBalance: options?.lockedBalance ?? 0,
                },
              },
            }),
      },
      select: {
        id: true,
        uuid: true,
        username: true,
        role: true,
      },
    });

    trackedUserIds.add(created.id);

    const token =
      role === Role.ADMIN
        ? createAdminToken({
            id: created.id,
            uuid: created.uuid,
            username: created.username,
          })
        : createTestToken({
            id: created.id,
            uuid: created.uuid,
            username: created.username,
            role: created.role,
          });

    return {
      ...created,
      token,
    };
  }

  async function cleanupUsers(userIds: number[]) {
    if (userIds.length === 0) return;

    await prisma.discussionVote.deleteMany({
      where: {
        OR: [
          { userId: { in: userIds } },
          { reply: { authorId: { in: userIds } } },
          { reply: { thread: { authorId: { in: userIds } } } },
        ],
      },
    });
    await prisma.discussionReply.deleteMany({
      where: {
        OR: [
          { authorId: { in: userIds } },
          { thread: { authorId: { in: userIds } } },
        ],
      },
    });
    await prisma.discussionThread.deleteMany({
      where: { authorId: { in: userIds } },
    });
    await prisma.userNotification.deleteMany({
      where: { recipientId: { in: userIds } },
    });
    await prisma.coinTransaction.deleteMany({
      where: { wallet: { userId: { in: userIds } } },
    });
    await prisma.coinWallet.deleteMany({
      where: { userId: { in: userIds } },
    });
    await prisma.userProfile.deleteMany({
      where: { userId: { in: userIds } },
    });
    await prisma.user.deleteMany({
      where: { id: { in: userIds } },
    });

    for (const id of userIds) {
      trackedUserIds.delete(id);
    }
  }

  async function cleanupPrograms(programIds: number[]) {
    if (programIds.length === 0) return;
    await prisma.tryoutQuestion.deleteMany({
      where: { subtest: { tryoutPackage: { programId: { in: programIds } } } },
    });
    await prisma.tryoutSubtest.deleteMany({
      where: { tryoutPackage: { programId: { in: programIds } } },
    });
    await prisma.tryoutPackage.deleteMany({
      where: { programId: { in: programIds } },
    });
    await prisma.learningProgram.deleteMany({
      where: { id: { in: programIds } },
    });
    for (const id of programIds) {
      trackedProgramIds.delete(id);
    }
  }

  async function cleanupCourses(courseIds: number[]) {
    if (courseIds.length === 0) return;
    await prisma.lessonContentBlock.deleteMany({
      where: { lesson: { module: { courseId: { in: courseIds } } } },
    });
    await prisma.lessonMaterial.deleteMany({
      where: { module: { courseId: { in: courseIds } } },
    });
    await prisma.courseModule.deleteMany({
      where: { courseId: { in: courseIds } },
    });
    await prisma.course.deleteMany({
      where: { id: { in: courseIds } },
    });
    for (const id of courseIds) {
      trackedCourseIds.delete(id);
    }
  }

  beforeAll(async () => {
    const testApp = await createTestApp({ useRealPrisma: true });
    app = testApp.app;
    prisma = testApp.moduleFixture.get(PrismaService);
  }, 30_000);

  afterAll(async () => {
    await cleanupUsers([...trackedUserIds]);
    await cleanupPrograms([...trackedProgramIds]);
    await cleanupCourses([...trackedCourseIds]);
    await app.close();
  }, 30_000);

  describe('Tier 3 — Forensic Concurrency Races (Live MySQL InnoDB)', () => {
    it('prevents bounty double-spend when 10 concurrent POST /discussions request 80 coins against 100 balance', async () => {
      const author = await seedUser({ balance: 100, lockedBalance: 0 });
      try {
        const responses = await Promise.all(
          Array.from({ length: 10 }, (_, idx) =>
            request(app.getHttpServer())
              .post('/discussions')
              .set('Authorization', `Bearer ${author.token}`)
              .send({
                title: `${runPrefix} Race Bounty #${idx}`,
                content: 'Testing atomic wallet lock under concurrency',
                category: DiscussionCategory.GENERAL,
                bountyCoins: 80,
              }),
          ),
        );

        const created = responses.filter((r) => r.status === 201);
        const rejected = responses.filter((r) => r.status === 400);

        expect(created).toHaveLength(1);
        expect(rejected).toHaveLength(9);
        for (const r of rejected) {
          expect(r.body.message).toBe(
            'Saldo koin tidak mencukupi untuk dikunci',
          );
        }

        const dbThreads = await prisma.discussionThread.findMany({
          where: { authorId: author.id },
        });
        expect(dbThreads).toHaveLength(1);

        const wallet = await prisma.coinWallet.findUniqueOrThrow({
          where: { userId: author.id },
        });
        expect(Number(wallet.balance)).toBe(20);
        expect(wallet.lockedBalance).toBe(80);
      } finally {
        await cleanupUsers([author.id]);
      }
    }, 30_000);

    it('awards bounty, +15 rep, and notification strictly once across 6 concurrent best-answer calls', async () => {
      const author = await seedUser({ balance: 100, lockedBalance: 0 });
      const answererA = await seedUser({ balance: 10, reputationPoints: 5 });
      const answererB = await seedUser({ balance: 10, reputationPoints: 5 });

      try {
        const threadRes = await request(app.getHttpServer())
          .post('/discussions')
          .set('Authorization', `Bearer ${author.token}`)
          .send({
            title: `${runPrefix} Best Answer Race`,
            content: 'Pick only one winner',
            bountyCoins: 60,
          })
          .expect(201);

        const replyARes = await request(app.getHttpServer())
          .post(`/discussions/${threadRes.body.id}/replies`)
          .set('Authorization', `Bearer ${answererA.token}`)
          .send({ content: 'Answer A' })
          .expect(201);

        const replyBRes = await request(app.getHttpServer())
          .post(`/discussions/${threadRes.body.id}/replies`)
          .set('Authorization', `Bearer ${answererB.token}`)
          .send({ content: 'Answer B' })
          .expect(201);

        const targets = [
          replyARes.body.id,
          replyBRes.body.id,
          replyARes.body.id,
          replyBRes.body.id,
          replyARes.body.id,
          replyBRes.body.id,
        ];

        const results = await Promise.all(
          targets.map((replyId) =>
            request(app.getHttpServer())
              .post(
                `/discussions/${threadRes.body.id}/best-answer/${replyId}`,
              )
              .set('Authorization', `Bearer ${author.token}`),
          ),
        );

        const winners = results.filter((r) => r.status === 200);
        const losers = results.filter((r) => r.status === 400);

        expect(winners).toHaveLength(1);
        expect(losers).toHaveLength(5);
        for (const r of losers) {
          expect(r.body.message).toBe(
            'Diskusi sudah memiliki jawaban terbaik atau telah dihapus',
          );
        }

        const winningReplyId = winners[0].body.bestReplyId;
        const winnerUser =
          winningReplyId === replyARes.body.id ? answererA : answererB;
        const loserUser =
          winningReplyId === replyARes.body.id ? answererB : answererA;

        const dbThread = await prisma.discussionThread.findUniqueOrThrow({
          where: { id: threadRes.body.id },
        });
        expect(dbThread.isResolved).toBe(true);
        expect(dbThread.bestReplyId).toBe(winningReplyId);

        const bestReplies = await prisma.discussionReply.findMany({
          where: { threadId: threadRes.body.id, isBestAnswer: true },
        });
        expect(bestReplies).toHaveLength(1);
        expect(bestReplies[0].id).toBe(winningReplyId);

        const [authorWallet, winnerWallet, loserWallet] = await Promise.all([
          prisma.coinWallet.findUniqueOrThrow({
            where: { userId: author.id },
          }),
          prisma.coinWallet.findUniqueOrThrow({
            where: { userId: winnerUser.id },
          }),
          prisma.coinWallet.findUniqueOrThrow({
            where: { userId: loserUser.id },
          }),
        ]);
        expect(Number(authorWallet.balance)).toBe(40);
        expect(authorWallet.lockedBalance).toBe(0);
        expect(Number(winnerWallet.balance)).toBe(70);
        expect(Number(loserWallet.balance)).toBe(10);

        const txs = await prisma.coinTransaction.findMany({
          where: {
            walletId: { in: [authorWallet.id, winnerWallet.id] },
          },
          orderBy: { id: 'asc' },
        });
        expect(txs).toHaveLength(2);
        expect(txs.map((t) => t.transactionType)).toEqual([
          CoinTransactionType.DEDUCTION,
          CoinTransactionType.TOPUP,
        ]);

        const [winnerProfile, loserProfile] = await Promise.all([
          prisma.userProfile.findUniqueOrThrow({
            where: { userId: winnerUser.id },
          }),
          prisma.userProfile.findUniqueOrThrow({
            where: { userId: loserUser.id },
          }),
        ]);
        expect(winnerProfile.reputationPoints).toBe(20);
        expect(loserProfile.reputationPoints).toBe(5);

        const awardNotifs = await prisma.userNotification.findMany({
          where: {
            recipientId: { in: [answererA.id, answererB.id] },
            notificationType: NotificationType.DISCUSSION,
          },
        });
        expect(awardNotifs).toHaveLength(1);
        expect(awardNotifs[0].recipientId).toBe(winnerUser.id);
      } finally {
        await cleanupUsers([author.id, answererA.id, answererB.id]);
      }
    }, 30_000);

    it('preserves 100% coin conservation across 6 concurrent DELETE vs best-answer races', async () => {
      const trials = 6;
      for (let i = 0; i < trials; i++) {
        const author = await seedUser({ balance: 100, lockedBalance: 0 });
        const answerer = await seedUser({ balance: 25, reputationPoints: 0 });

        try {
          const threadRes = await request(app.getHttpServer())
            .post('/discussions')
            .set('Authorization', `Bearer ${author.token}`)
            .send({
              title: `${runPrefix} Delete vs BestAnswer #${i}`,
              content: 'Race CAS test',
              bountyCoins: 50,
            })
            .expect(201);

          const replyRes = await request(app.getHttpServer())
            .post(`/discussions/${threadRes.body.id}/replies`)
            .set('Authorization', `Bearer ${answerer.token}`)
            .send({ content: 'Candidate reply' })
            .expect(201);

          // Alternate launch order across trials to exercise both winners
          const callBest = () =>
            request(app.getHttpServer())
              .post(
                `/discussions/${threadRes.body.id}/best-answer/${replyRes.body.id}`,
              )
              .set('Authorization', `Bearer ${author.token}`);

          const callDelete = () =>
            request(app.getHttpServer())
              .delete(`/discussions/${threadRes.body.id}`)
              .set('Authorization', `Bearer ${author.token}`);

          const [bestRes, delRes] =
            i % 2 === 0
              ? await Promise.all([callBest(), callDelete()])
              : await Promise.all([callDelete(), callBest()]).then(
                  ([d, b]) => [b, d],
                );

          if (bestRes.status === 200) {
            expect(delRes.status).toBe(200);
            expect(delRes.body.unlockedBountyCoins).toBe(0);
          } else {
            expect(bestRes.status).toBe(400);
            expect(bestRes.body.message).toBe(
              'Diskusi sudah memiliki jawaban terbaik atau telah dihapus',
            );
            expect(delRes.status).toBe(200);
            expect(delRes.body.unlockedBountyCoins).toBe(50);
          }

          const [authorWallet, answererWallet] = await Promise.all([
            prisma.coinWallet.findUniqueOrThrow({
              where: { userId: author.id },
            }),
            prisma.coinWallet.findUniqueOrThrow({
              where: { userId: answerer.id },
            }),
          ]);

          // Strict coin conservation invariant: 100 + 25 = 125 total, zero locked coins remaining
          expect(authorWallet.lockedBalance).toBe(0);
          expect(
            Number(authorWallet.balance) +
              authorWallet.lockedBalance +
              Number(answererWallet.balance),
          ).toBe(125);
        } finally {
          await cleanupUsers([author.id, answerer.id]);
        }
      }
    }, 30_000);

    it('maintains vote/upvoteCount/reputation consistency across duplicate concurrent votes from same user (unvoted & voted starts)', async () => {
      const author = await seedUser({ reputationPoints: 10 });
      const voter = await seedUser();

      try {
        const threadRes = await request(app.getHttpServer())
          .post('/discussions')
          .set('Authorization', `Bearer ${voter.token}`)
          .send({
            title: `${runPrefix} Duplicate Vote Race`,
            content: 'Same user spamming vote',
          })
          .expect(201);

        const replyRes = await request(app.getHttpServer())
          .post(`/discussions/${threadRes.body.id}/replies`)
          .set('Authorization', `Bearer ${author.token}`)
          .send({ content: 'Target reply' })
          .expect(201);

        // Phase A: start unvoted, fire 8 concurrent votes
        const batchA = await Promise.all(
          Array.from({ length: 8 }, () =>
            request(app.getHttpServer())
              .post(`/discussions/replies/${replyRes.body.id}/vote`)
              .set('Authorization', `Bearer ${voter.token}`),
          ),
        );
        for (const r of batchA) {
          expect(r.status).toBe(200);
        }

        const countAfterA = await prisma.discussionVote.count({
          where: { replyId: replyRes.body.id, userId: voter.id },
        });
        expect(countAfterA).toBeLessThanOrEqual(1);

        const replyAfterA = await prisma.discussionReply.findUniqueOrThrow({
          where: { id: replyRes.body.id },
        });
        const profileAfterA = await prisma.userProfile.findUniqueOrThrow({
          where: { userId: author.id },
        });
        expect(replyAfterA.upvoteCount).toBe(countAfterA);
        expect(profileAfterA.reputationPoints).toBe(10 + countAfterA);

        // Ensure state is voted (=1), then run Phase B starting from voted
        if (countAfterA === 0) {
          await request(app.getHttpServer())
            .post(`/discussions/replies/${replyRes.body.id}/vote`)
            .set('Authorization', `Bearer ${voter.token}`)
            .expect(200);
        }

        const batchB = await Promise.all(
          Array.from({ length: 8 }, () =>
            request(app.getHttpServer())
              .post(`/discussions/replies/${replyRes.body.id}/vote`)
              .set('Authorization', `Bearer ${voter.token}`),
          ),
        );
        for (const r of batchB) {
          expect(r.status).toBe(200);
        }

        const countAfterB = await prisma.discussionVote.count({
          where: { replyId: replyRes.body.id, userId: voter.id },
        });
        expect(countAfterB).toBeLessThanOrEqual(1);

        const replyAfterB = await prisma.discussionReply.findUniqueOrThrow({
          where: { id: replyRes.body.id },
        });
        const profileAfterB = await prisma.userProfile.findUniqueOrThrow({
          where: { userId: author.id },
        });
        expect(replyAfterB.upvoteCount).toBe(countAfterB);
        expect(profileAfterB.reputationPoints).toBe(10 + countAfterB);
      } finally {
        await cleanupUsers([author.id, voter.id]);
      }
    }, 30_000);

    it('accumulates exact upvoteCount and reputation across 10 distinct concurrent voters without lost updates', async () => {
      const threadOwner = await seedUser();
      const replyAuthor = await seedUser({ reputationPoints: 5 });
      const voters = await Promise.all(
        Array.from({ length: 10 }, () => seedUser()),
      );

      try {
        const threadRes = await request(app.getHttpServer())
          .post('/discussions')
          .set('Authorization', `Bearer ${threadOwner.token}`)
          .send({
            title: `${runPrefix} 10 Distinct Voters Race`,
            content: 'No lost updates on upvoteCount or reputation',
          })
          .expect(201);

        const replyRes = await request(app.getHttpServer())
          .post(`/discussions/${threadRes.body.id}/replies`)
          .set('Authorization', `Bearer ${replyAuthor.token}`)
          .send({ content: 'High-value answer' })
          .expect(201);

        const responses = await Promise.all(
          voters.map((v) =>
            request(app.getHttpServer())
              .post(`/discussions/replies/${replyRes.body.id}/vote`)
              .set('Authorization', `Bearer ${v.token}`),
          ),
        );

        expect(responses.every((r) => r.status === 200)).toBe(true);
        expect(responses.every((r) => r.body.voted === true)).toBe(true);

        const dbVoteCount = await prisma.discussionVote.count({
          where: { replyId: replyRes.body.id },
        });
        expect(dbVoteCount).toBe(10);

        const dbReply = await prisma.discussionReply.findUniqueOrThrow({
          where: { id: replyRes.body.id },
        });
        expect(dbReply.upvoteCount).toBe(10);

        const dbProfile = await prisma.userProfile.findUniqueOrThrow({
          where: { userId: replyAuthor.id },
        });
        expect(dbProfile.reputationPoints).toBe(15);
      } finally {
        await cleanupUsers([
          threadOwner.id,
          replyAuthor.id,
          ...voters.map((v) => v.id),
        ]);
      }
    }, 30_000);
  });

  describe('Tier 4 — Live-MySQL Multi-Feature Real-World Scenarios', () => {
    it('Scenario A: CBT TryoutQuestion non-spoiler Q&A -> nested replies -> vote -> bounty award -> notification read -> wallet audit', async () => {
      const studentA = await seedUser({ balance: 150, reputationPoints: 0 });
      const studentB = await seedUser({ balance: 20, reputationPoints: 10 });

      const program = await prisma.learningProgram.create({
        data: {
          name: `${runPrefix}_SNBT`,
          slug: `${runPrefix}-snbt`,
          tryoutPackages: {
            create: {
              title: `${runPrefix} Tryout #1`,
              description: 'Live CBT package',
              totalDurationMinutes: 60,
              subtests: {
                create: {
                  subtestName: 'Penalaran Kuantitatif',
                  durationMinutes: 30,
                  questionCount: 1,
                  questions: {
                    create: {
                      questionText: 'Jika 2x + 3 = 11, berapakah x?',
                      explanationText: 'SPOILER_LIVE_MYSQL: 2x = 8 -> x = 4',
                    },
                  },
                },
              },
            },
          },
        },
        include: {
          tryoutPackages: {
            include: {
              subtests: {
                include: { questions: true },
              },
            },
          },
        },
      });
      trackedProgramIds.add(program.id);
      const questionId = program.tryoutPackages[0].subtests[0].questions[0].id;

      try {
        const threadRes = await request(app.getHttpServer())
          .post('/discussions')
          .set('Authorization', `Bearer ${studentA.token}`)
          .send({
            title: `${runPrefix} Tanya Soal Aljabar`,
            content: 'Bagaimana langkah cepatnya?',
            category: DiscussionCategory.TRYOUT_QUESTION,
            tryoutQuestionId: questionId,
            bountyCoins: 50,
          })
          .expect(201);

        const rootReply = await request(app.getHttpServer())
          .post(`/discussions/${threadRes.body.id}/replies`)
          .set('Authorization', `Bearer ${studentB.token}`)
          .send({ content: 'Kurangkan kedua ruas dengan 3, lalu bagi 2.' })
          .expect(201);

        await request(app.getHttpServer())
          .post(`/discussions/${threadRes.body.id}/replies`)
          .set('Authorization', `Bearer ${studentA.token}`)
          .send({
            content: 'Terima kasih, jelas sekali!',
            parentReplyId: rootReply.body.id,
          })
          .expect(201);

        // Non-spoiler GET detail + viewCount check
        const detail = await request(app.getHttpServer())
          .get(`/discussions/${threadRes.body.id}`)
          .expect(200);
        expect(detail.body.viewCount).toBe(1);
        expect(detail.body.tryoutQuestion.questionText).toBe(
          'Jika 2x + 3 = 11, berapakah x?',
        );
        expect(detail.body.tryoutQuestion.explanationText).toBeUndefined();
        expect(detail.body.replies).toHaveLength(1);
        expect(detail.body.replies[0].childReplies).toHaveLength(1);

        await request(app.getHttpServer())
          .post(`/discussions/replies/${rootReply.body.id}/vote`)
          .set('Authorization', `Bearer ${studentA.token}`)
          .expect(200);

        await request(app.getHttpServer())
          .post(
            `/discussions/${threadRes.body.id}/best-answer/${rootReply.body.id}`,
          )
          .set('Authorization', `Bearer ${studentA.token}`)
          .expect(200);

        // Student B reads notification and marks all read
        const notifRes = await request(app.getHttpServer())
          .get('/notifications?unreadOnly=true')
          .set('Authorization', `Bearer ${studentB.token}`)
          .expect(200);
        expect(notifRes.body.total).toBe(1);
        expect(notifRes.body.data[0].notificationType).toBe(
          NotificationType.DISCUSSION,
        );

        await request(app.getHttpServer())
          .patch(`/notifications/${notifRes.body.data[0].id}/read`)
          .set('Authorization', `Bearer ${studentB.token}`)
          .expect(200);

        const [wA, wB, pB] = await Promise.all([
          prisma.coinWallet.findUniqueOrThrow({
            where: { userId: studentA.id },
          }),
          prisma.coinWallet.findUniqueOrThrow({
            where: { userId: studentB.id },
          }),
          prisma.userProfile.findUniqueOrThrow({
            where: { userId: studentB.id },
          }),
        ]);
        expect(Number(wA.balance)).toBe(100);
        expect(wA.lockedBalance).toBe(0);
        expect(Number(wB.balance)).toBe(70);
        expect(pB.reputationPoints).toBe(26); // 10 + 1 vote + 15 best answer
      } finally {
        await cleanupUsers([studentA.id, studentB.id]);
        await cleanupPrograms([program.id]);
      }
    }, 30_000);

    it('Scenario B: Course Lesson non-spoiler Q&A -> unresolved delete unlocks coins -> re-use unlocked coins -> ADMIN moderation delete', async () => {
      const student = await seedUser({ balance: 80 });
      const admin = await seedUser({ role: Role.ADMIN });

      const course = await prisma.course.create({
        data: {
          title: `${runPrefix} Kalkulus`,
          slug: `${runPrefix}-kalkulus`,
          description: 'Live LMS course',
          category: 'Matematika',
          level: 'INTERMEDIATE',
          modules: {
            create: {
              title: 'Turunan',
              lessons: {
                create: {
                  title: 'Aturan Rantai',
                  slug: 'aturan-rantai',
                  estimatedReadMinutes: 10,
                  blocks: {
                    create: {
                      blockType: LessonBlockType.TEXT,
                      textContent: 'SPOILER_LESSON_BLOCK_CONTENT',
                    },
                  },
                },
              },
            },
          },
        },
        include: {
          modules: {
            include: { lessons: true },
          },
        },
      });
      trackedCourseIds.add(course.id);
      const lessonId = course.modules[0].lessons[0].id;

      try {
        const draftRes = await request(app.getHttpServer())
          .post('/discussions')
          .set('Authorization', `Bearer ${student.token}`)
          .send({
            title: `${runPrefix} Tanya Aturan Rantai`,
            content: 'Bagaimana menurunkan f(g(x))?',
            category: DiscussionCategory.COURSE_LESSON,
            lessonId,
            bountyCoins: 75,
          })
          .expect(201);

        const lessonDetail = await request(app.getHttpServer())
          .get(`/discussions/${draftRes.body.id}`)
          .expect(200);
        expect(lessonDetail.body.lesson.title).toBe('Aturan Rantai');
        expect(lessonDetail.body.lesson.blocks).toBeUndefined();

        // Student deletes unresolved thread -> 75 coins unlocked
        const del1 = await request(app.getHttpServer())
          .delete(`/discussions/${draftRes.body.id}`)
          .set('Authorization', `Bearer ${student.token}`)
          .expect(200);
        expect(del1.body.unlockedBountyCoins).toBe(75);

        // Student re-uses unlocked coins to create a new thread
        const repostRes = await request(app.getHttpServer())
          .post('/discussions')
          .set('Authorization', `Bearer ${student.token}`)
          .send({
            title: `${runPrefix} Repost Aturan Rantai`,
            content: 'Versi lebih jelas',
            category: DiscussionCategory.COURSE_LESSON,
            lessonId,
            bountyCoins: 75,
          })
          .expect(201);

        // ADMIN deletes thread -> unlocks 75 coins back to student
        const adminDel = await request(app.getHttpServer())
          .delete(`/discussions/${repostRes.body.id}`)
          .set('Authorization', `Bearer ${admin.token}`)
          .expect(200);
        expect(adminDel.body.unlockedBountyCoins).toBe(75);

        const finalWallet = await prisma.coinWallet.findUniqueOrThrow({
          where: { userId: student.id },
        });
        expect(Number(finalWallet.balance)).toBe(80);
        expect(finalWallet.lockedBalance).toBe(0);
      } finally {
        await cleanupUsers([student.id, admin.id]);
        await cleanupCourses([course.id]);
      }
    }, 30_000);
  });

  describe('Tier 5 — Adversarial Hardening & Regression Probes (Live MySQL)', () => {
    it('prevents coin destruction on bountyCoins > INT32_MAX (3_000_000_000 -> 400, 0 coins lost) and rejects >64-bit query overflows with 400', async () => {
      const richUser = await seedUser({
        balance: 5_000_000_000,
        lockedBalance: 0,
      });

      try {
        await request(app.getHttpServer())
          .post('/discussions')
          .set('Authorization', `Bearer ${richUser.token}`)
          .send({
            title: `${runPrefix} Overflow Bounty`,
            content: 'Should reject > INT32_MAX',
            bountyCoins: 3_000_000_000,
          })
          .expect(400);

        const walletAfter = await prisma.coinWallet.findUniqueOrThrow({
          where: { userId: richUser.id },
        });
        expect(Number(walletAfter.balance)).toBe(5_000_000_000);
        expect(walletAfter.lockedBalance).toBe(0);

        // Also verify WalletController POST /wallet/lock rejects > INT32_MAX
        await request(app.getHttpServer())
          .post('/wallet/lock')
          .set('Authorization', `Bearer ${richUser.token}`)
          .send({ amount: 3_000_000_000 })
          .expect(400);

        // Query / pagination >64-bit overflows must return 400, never 500
        await request(app.getHttpServer())
          .get('/discussions?page=999999999999999999')
          .expect(400);
        await request(app.getHttpServer())
          .get('/discussions?tryoutQuestionId=99999999999999999999')
          .expect(400);
        await request(app.getHttpServer())
          .get('/discussions?lessonId=99999999999999999999')
          .expect(400);
        await request(app.getHttpServer())
          .get('/notifications?page=999999999999999999')
          .set('Authorization', `Bearer ${richUser.token}`)
          .expect(400);
      } finally {
        await cleanupUsers([richUser.id]);
      }
    }, 30_000);

    it('escapes SQL LIKE wildcards (%, _, \\) literally in GET /discussions?search= against live MySQL', async () => {
      const author = await seedUser();
      const srchTag = `srch${Date.now()}`;

      try {
        const titles = [
          `${srchTag} Integral 100% Mudah`,
          `${srchTag} Matriks_Determinan`,
          `${srchTag} Diskon 1000 Koin`,
          `${srchTag} Biasa Saja`,
          `${srchTag} Path\\Folder`,
        ];

        for (const title of titles) {
          await request(app.getHttpServer())
            .post('/discussions')
            .set('Authorization', `Bearer ${author.token}`)
            .send({
              title,
              content: `Konten bersih ${srchTag}`,
            })
            .expect(201);
        }

        const pctOnly = await request(app.getHttpServer())
          .get('/discussions')
          .query({ search: '%' })
          .expect(200);
        const pctTitles = pctOnly.body.data
          .map((d: any) => d.title)
          .filter((t: string) => t.includes(srchTag));
        expect(pctTitles).toEqual([`${srchTag} Integral 100% Mudah`]);

        const underscoreOnly = await request(app.getHttpServer())
          .get('/discussions')
          .query({ search: '_' })
          .expect(200);
        const underscoreTitles = underscoreOnly.body.data
          .map((d: any) => d.title)
          .filter((t: string) => t.includes(srchTag));
        expect(underscoreTitles).toEqual([`${srchTag} Matriks_Determinan`]);

        const hundredPct = await request(app.getHttpServer())
          .get('/discussions')
          .query({ search: '100%' })
          .expect(200);
        const hundredPctTitles = hundredPct.body.data
          .map((d: any) => d.title)
          .filter((t: string) => t.includes(srchTag));
        expect(hundredPctTitles).toEqual([`${srchTag} Integral 100% Mudah`]);

        const backslashOnly = await request(app.getHttpServer())
          .get('/discussions')
          .query({ search: '\\' })
          .expect(200);
        const backslashTitles = backslashOnly.body.data
          .map((d: any) => d.title)
          .filter((t: string) => t.includes(srchTag));
        expect(backslashTitles).toEqual([`${srchTag} Path\\Folder`]);
      } finally {
        await cleanupUsers([author.id]);
      }
    }, 30_000);

    it('prevents TOCTOU vote persistence on soft-deleted thread under concurrent DELETE /discussions/:id vs toggleVote', async () => {
      // Part A: 6 concurrent DELETE vs toggleVote trials
      for (let i = 0; i < 6; i++) {
        const threadOwner = await seedUser();
        const replyAuthor = await seedUser({ reputationPoints: 10 });

        try {
          const threadRes = await request(app.getHttpServer())
            .post('/discussions')
            .set('Authorization', `Bearer ${threadOwner.token}`)
            .send({
              title: `${runPrefix} Delete vs Vote #${i}`,
              content: 'TOCTOU race check',
            })
            .expect(201);

          const replyRes = await request(app.getHttpServer())
            .post(`/discussions/${threadRes.body.id}/replies`)
            .set('Authorization', `Bearer ${replyAuthor.token}`)
            .send({ content: 'Target reply' })
            .expect(201);

          const callDelete = () =>
            request(app.getHttpServer())
              .delete(`/discussions/${threadRes.body.id}`)
              .set('Authorization', `Bearer ${threadOwner.token}`);

          const callVote = () =>
            request(app.getHttpServer())
              .post(`/discussions/replies/${replyRes.body.id}/vote`)
              .set('Authorization', `Bearer ${threadOwner.token}`);

          const [delRes, voteRes] =
            i % 2 === 0
              ? await Promise.all([callDelete(), callVote()])
              : await Promise.all([callVote(), callDelete()]).then(
                  ([v, d]) => [d, v],
                );

          expect(delRes.status).toBe(200);
          expect([200, 404]).toContain(voteRes.status);

          const [voteCount, dbReply, dbProfile] = await Promise.all([
            prisma.discussionVote.count({
              where: { replyId: replyRes.body.id },
            }),
            prisma.discussionReply.findUniqueOrThrow({
              where: { id: replyRes.body.id },
            }),
            prisma.userProfile.findUniqueOrThrow({
              where: { userId: replyAuthor.id },
            }),
          ]);

          if (voteRes.status === 404) {
            expect(voteRes.body.message).toBe('Balasan diskusi tidak ditemukan');
            expect(voteCount).toBe(0);
            expect(dbReply.upvoteCount).toBe(0);
            expect(dbProfile.reputationPoints).toBe(10);
          } else {
            expect(voteCount).toBe(1);
            expect(dbReply.upvoteCount).toBe(1);
            expect(dbProfile.reputationPoints).toBe(11);
          }
        } finally {
          await cleanupUsers([threadOwner.id, replyAuthor.id]);
        }
      }

      // Part B: Deterministic InnoDB row-lock TOCTOU proof — toggleVote passes pre-tx check
      // while thread is live, then blocks on FOR UPDATE while DELETE commits deleted_at
      const owner = await seedUser();
      const answerer = await seedUser({ reputationPoints: 5 });

      try {
        const threadRes = await request(app.getHttpServer())
          .post('/discussions')
          .set('Authorization', `Bearer ${owner.token}`)
          .send({
            title: `${runPrefix} Deterministic TOCTOU Lock`,
            content: 'Deterministic lock proof',
          })
          .expect(201);

        const replyRes = await request(app.getHttpServer())
          .post(`/discussions/${threadRes.body.id}/replies`)
          .set('Authorization', `Bearer ${answerer.token}`)
          .send({ content: 'Locked reply' })
          .expect(201);

        let releaseTx!: () => void;
        const lockAcquired = new Promise<void>((resolve) => {
          void prisma.$transaction(async (tx) => {
            await tx.$queryRaw`SELECT id FROM discussion_threads WHERE id = ${threadRes.body.id} FOR UPDATE`;
            resolve();
            await new Promise<void>((done) => {
              releaseTx = done;
            });
            await tx.discussionThread.update({
              where: { id: threadRes.body.id },
              data: { deletedAt: new Date() },
            });
          });
        });

        await lockAcquired;

        const votePromise = request(app.getHttpServer())
          .post(`/discussions/replies/${replyRes.body.id}/vote`)
          .set('Authorization', `Bearer ${owner.token}`);

        // Allow toggleVote to pass pre-tx findUnique and block on FOR UPDATE
        await new Promise((r) => setTimeout(r, 80));
        releaseTx();

        const voteRes = await votePromise;
        expect(voteRes.status).toBe(404);
        expect(voteRes.body.message).toBe('Balasan diskusi tidak ditemukan');

        const persistedVotes = await prisma.discussionVote.count({
          where: { replyId: replyRes.body.id },
        });
        expect(persistedVotes).toBe(0);
      } finally {
        await cleanupUsers([owner.id, answerer.id]);
      }
    }, 30_000);

    it('rolls back createReply in MySQL when sendNotification throws inside tx, and auto-creates missing CoinWallet on selectBestAnswer', async () => {
      const author = await seedUser({ balance: 100 });
      const walletlessWinner = await seedUser({
        withoutWallet: true,
        reputationPoints: 0,
      });
      const notificationService = app.get(NotificationService);

      try {
        const threadRes = await request(app.getHttpServer())
          .post('/discussions')
          .set('Authorization', `Bearer ${author.token}`)
          .send({
            title: `${runPrefix} Rollback & Auto-Wallet`,
            content: 'Live MySQL tx tests',
            bountyCoins: 40,
          })
          .expect(201);

        // 1. Force sendNotification failure -> reply creation must roll back cleanly
        const spy = vi
          .spyOn(notificationService, 'sendNotification')
          .mockRejectedValueOnce(new Error('Simulated notification failure'));

        try {
          const failedReply = await request(app.getHttpServer())
            .post(`/discussions/${threadRes.body.id}/replies`)
            .set('Authorization', `Bearer ${walletlessWinner.token}`)
            .send({ content: 'Must roll back' });
          expect(failedReply.status).toBe(500);
        } finally {
          spy.mockRestore();
        }

        const replyCountAfterRollback = await prisma.discussionReply.count({
          where: { threadId: threadRes.body.id },
        });
        expect(replyCountAfterRollback).toBe(0);

        // 2. Normal reply by walletless winner + selectBestAnswer auto-creates CoinWallet
        const replyRes = await request(app.getHttpServer())
          .post(`/discussions/${threadRes.body.id}/replies`)
          .set('Authorization', `Bearer ${walletlessWinner.token}`)
          .send({ content: 'Valid answer from walletless user' })
          .expect(201);

        expect(
          await prisma.coinWallet.findUnique({
            where: { userId: walletlessWinner.id },
          }),
        ).toBeNull();

        await request(app.getHttpServer())
          .post(
            `/discussions/${threadRes.body.id}/best-answer/${replyRes.body.id}`,
          )
          .set('Authorization', `Bearer ${author.token}`)
          .expect(200);

        const createdWallet = await prisma.coinWallet.findUniqueOrThrow({
          where: { userId: walletlessWinner.id },
        });
        expect(Number(createdWallet.balance)).toBe(40);
      } finally {
        await cleanupUsers([author.id, walletlessWinner.id]);
      }
    }, 30_000);
  });
});
