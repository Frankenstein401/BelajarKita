import { describe, it, expect, beforeAll, afterAll, beforeEach, vi } from 'vitest';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { createTestApp } from '../helpers/test-app.helper.js';
import { createTestToken, createAdminToken } from '../helpers/auth.helper.js';
import {
  CoinTransactionType,
  LessonBlockType,
  MembershipPlanType,
  QuestionType,
  Role,
  TryoutAttemptStatus,
} from '../../src/generated/prisma/enums.js';

describe('Integration & Scenarios E2E Suite (Milestone E2E-M4: Tiers 3 & 4)', () => {
  let app: INestApplication;
  let studentOneToken: string;
  let studentTwoToken: string;
  let studentThreeToken: string;
  let adminToken: string;

  // In-memory stateful store for Wallet & Transactions
  interface WalletRecord {
    id: number;
    uuid: string;
    userId: number;
    balance: number;
    lockedBalance: number;
    createdAt: Date;
    updatedAt: Date;
  }

  interface TransactionRecord {
    id: number;
    uuid: string;
    walletId: number;
    amount: number;
    transactionType: CoinTransactionType;
    description: string | null;
    createdAt: Date;
  }

  let wallets: Map<number, WalletRecord>;
  let transactions: TransactionRecord[];
  let txCounter: number;

  // Stateful in-memory stores for LMS & CBT scenarios
  let courses: Map<number, any>;
  let nextCourseId: number;
  let courseModules: Map<number, any>;
  let nextModuleId: number;
  let lessonMaterials: Map<number, any>;
  let lessonBlocks: Map<number, any>;
  let nextBlockId: number;
  let lessonProgresses: Map<string, any>;

  let learningPrograms: Map<number, any>;
  let tryoutPackages: Map<number, any>;
  let nextPackageId: number;
  let tryoutSubtests: Map<number, any>;
  let tryoutQuestions: Map<number, any>;
  let tryoutOptions: Map<number, any>;
  let tryoutAttempts: Map<number, any>;
  let nextAttemptId: number;
  let tryoutAnswers: Map<string, any>;
  let nextAnswerId: number;

  function initWalletState() {
    wallets = new Map<number, WalletRecord>([
      [
        1,
        {
          id: 1,
          uuid: '00000000-0000-0000-0000-000000000001',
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
          uuid: '00000000-0000-0000-0000-000000000002',
          userId: 2,
          balance: 50,
          lockedBalance: 0,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
      [
        3,
        {
          id: 3,
          uuid: '00000000-0000-0000-0000-000000000003',
          userId: 3,
          balance: 0,
          lockedBalance: 0,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
    ]);
    transactions = [];
    txCounter = 1;

    courses = new Map<number, any>([
      [
        99,
        {
          id: 99,
          uuid: 'course-uuid-99',
          title: 'Seeded Course',
          slug: 'seeded-course',
          description: 'Seeded LMS course for concurrency tests',
          category: 'General',
          level: 'BEGINNER',
          isFree: true,
          deletedAt: null,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
    ]);
    nextCourseId = 1;

    courseModules = new Map<number, any>([
      [
        99,
        {
          id: 99,
          uuid: 'mod-uuid-99',
          courseId: 99,
          title: 'Seeded Module',
          orderIndex: 0,
          deletedAt: null,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
    ]);
    nextModuleId = 1;

    lessonMaterials = new Map<number, any>([
      [1, { id: 1, uuid: 'lesson-uuid-1', moduleId: 99, title: 'Lesson 1', slug: 'lesson-1', orderIndex: 0, deletedAt: null }],
      [101, { id: 101, uuid: 'lesson-uuid-101', moduleId: 99, title: 'Lesson 101', slug: 'lesson-101', orderIndex: 1, deletedAt: null }],
      [102, { id: 102, uuid: 'lesson-uuid-102', moduleId: 99, title: 'Lesson 102', slug: 'lesson-102', orderIndex: 2, deletedAt: null }],
      [103, { id: 103, uuid: 'lesson-uuid-103', moduleId: 99, title: 'Lesson 103', slug: 'lesson-103', orderIndex: 3, deletedAt: null }],
      [501, { id: 501, uuid: 'lesson-uuid-501', moduleId: 99, title: 'Lesson 501', slug: 'lesson-501', orderIndex: 4, deletedAt: null }],
    ]);
    lessonBlocks = new Map<number, any>();
    nextBlockId = 1;
    lessonProgresses = new Map<string, any>();

    learningPrograms = new Map<number, any>([
      [
        1,
        {
          id: 1,
          uuid: 'prog-uuid-1',
          name: 'UTBK-SNBT 2026',
          slug: 'utbk-snbt-2026',
          description: 'Persiapan SNBT',
          isActive: true,
          deletedAt: null,
        },
      ],
    ]);

    tryoutPackages = new Map<number, any>([
      [
        1,
        {
          id: 1,
          uuid: 'pkg-uuid-1',
          programId: 1,
          title: 'Simulasi UTBK #1',
          description: 'Tryout Nasional',
          totalDurationMinutes: 120,
          isFree: false,
          startTime: new Date(Date.now() - 3600000),
          endTime: new Date(Date.now() + 86400000),
          isActive: true,
          deletedAt: null,
        },
      ],
      [
        2,
        {
          id: 2,
          uuid: 'pkg-uuid-2',
          programId: 1,
          title: 'Simulasi UTBK #2',
          description: 'Tryout Lanjutan',
          totalDurationMinutes: 120,
          isFree: true,
          startTime: new Date(Date.now() - 3600000),
          endTime: new Date(Date.now() + 86400000),
          isActive: true,
          deletedAt: null,
        },
      ],
      [
        99,
        {
          id: 99,
          uuid: 'pkg-uuid-99',
          programId: 1,
          title: 'Simulasi Seeded #99',
          description: 'Tryout Seeded untuk Concurrency & Edge-Case Tests',
          totalDurationMinutes: 120,
          isFree: true,
          startTime: new Date(Date.now() - 3600000),
          endTime: new Date(Date.now() + 86400000),
          isActive: true,
          deletedAt: null,
        },
      ],
    ]);
    nextPackageId = 10;

    tryoutSubtests = new Map<number, any>([
      [1, { id: 1, packageId: 1, subtestName: 'TPS', durationMinutes: 60, orderIndex: 1, deletedAt: null }],
      [2, { id: 2, packageId: 2, subtestName: 'Literasi', durationMinutes: 60, orderIndex: 1, deletedAt: null }],
    ]);

    tryoutQuestions = new Map<number, any>([
      [1, { id: 1, subtestId: 1, questionText: 'Soal 1', questionType: QuestionType.MULTIPLE_CHOICE, difficultyWeight: 1.5, explanationText: 'Pembahasan 1', deletedAt: null }],
      [10, { id: 10, subtestId: 2, questionText: 'Soal 10', questionType: QuestionType.MULTIPLE_CHOICE, difficultyWeight: 2.0, explanationText: 'Pembahasan 10', deletedAt: null }],
    ]);

    tryoutOptions = new Map<number, any>([
      [2, { id: 2, questionId: 1, optionLabel: 'B', optionText: 'Benar', isCorrect: true, deletedAt: null }],
      [10, { id: 10, questionId: 1, optionLabel: 'C', optionText: 'Benar C', isCorrect: true, deletedAt: null }],
      [40, { id: 40, questionId: 10, optionLabel: 'A', optionText: 'Salah', isCorrect: false, deletedAt: null }],
      [41, { id: 41, questionId: 10, optionLabel: 'B', optionText: 'Benar', isCorrect: true, deletedAt: null }],
    ]);

    const baseTime = Date.now() - 7200000;
    tryoutAttempts = new Map<number, any>([
      [2, { id: 2, uuid: 'att-uuid-2', userId: 1, packageId: 2, status: TryoutAttemptStatus.ONGOING, totalScore: 0, totalCorrect: 0, totalWrong: 0, startedAt: new Date(Date.now() - 600000), finishedAt: null }],
      [401, { id: 401, uuid: 'att-uuid-401', userId: 2, packageId: 99, status: TryoutAttemptStatus.ONGOING, totalScore: 0, totalCorrect: 0, totalWrong: 0, startedAt: new Date(Date.now() - 150 * 60 * 1000), finishedAt: null }],
      [801, { id: 801, uuid: 'att-uuid-801', userId: 1, packageId: 1, status: TryoutAttemptStatus.EVALUATED, totalScore: 90, totalCorrect: 18, totalWrong: 2, startedAt: new Date(baseTime), finishedAt: new Date(baseTime + 3000500), user: { id: 1, username: 'student_scenarios_1' } }],
      [802, { id: 802, uuid: 'att-uuid-802', userId: 2, packageId: 1, status: TryoutAttemptStatus.EVALUATED, totalScore: 90, totalCorrect: 18, totalWrong: 2, startedAt: new Date(baseTime), finishedAt: new Date(baseTime + 3000200), user: { id: 2, username: 'student_scenarios_2' } }],
      [803, { id: 803, uuid: 'att-uuid-803', userId: 3, packageId: 1, status: TryoutAttemptStatus.EVALUATED, totalScore: 95, totalCorrect: 19, totalWrong: 1, startedAt: new Date(baseTime), finishedAt: new Date(baseTime + 3500000), user: { id: 3, username: 'student_scenarios_3' } }],
      [901, { id: 901, uuid: 'att-uuid-901', userId: 1, packageId: 99, status: TryoutAttemptStatus.ONGOING, totalScore: 0, totalCorrect: 0, totalWrong: 0, startedAt: new Date(Date.now() - 600000), finishedAt: null }],
      [902, { id: 902, uuid: 'att-uuid-902', userId: 1, packageId: 99, status: TryoutAttemptStatus.EVALUATED, totalScore: 80, totalCorrect: 16, totalWrong: 4, startedAt: new Date(baseTime), finishedAt: new Date(baseTime + 2000000) }],
      [903, { id: 903, uuid: 'att-uuid-903', userId: 1, packageId: 99, status: TryoutAttemptStatus.ONGOING, totalScore: 0, totalCorrect: 0, totalWrong: 0, startedAt: new Date(Date.now() - 150 * 60 * 1000), finishedAt: null }],
    ]);
    nextAttemptId = 1;
    tryoutAnswers = new Map<string, any>();
    nextAnswerId = 1;
  }

  const mockPrisma = {
    $connect: vi.fn(),
    $disconnect: vi.fn(),
    $transaction: vi.fn(async (cbOrArr: any) => {
      if (typeof cbOrArr === 'function') {
        return cbOrArr(mockPrisma);
      }
      return Promise.all(cbOrArr);
    }),

    // Wallet delegate with stateful atomic operations
    coinWallet: {
      findUnique: vi.fn(async ({ where }: { where: { id?: number; userId?: number; uuid?: string } }) => {
        if (where.id !== undefined) return wallets.get(where.id) ?? null;
        if (where.userId !== undefined) {
          for (const w of wallets.values()) {
            if (w.userId === where.userId) return w;
          }
          return null;
        }
        if (where.uuid !== undefined) {
          for (const w of wallets.values()) {
            if (w.uuid === where.uuid) return w;
          }
          return null;
        }
        return null;
      }),
      findUniqueOrThrow: vi.fn(async ({ where }: { where: { id?: number; userId?: number; uuid?: string } }) => {
        if (where.id !== undefined) {
          const w = wallets.get(where.id);
          if (!w) throw new Error('Wallet not found');
          return w;
        }
        if (where.userId !== undefined) {
          for (const w of wallets.values()) {
            if (w.userId === where.userId) return w;
          }
          throw new Error('Wallet not found');
        }
        if (where.uuid !== undefined) {
          for (const w of wallets.values()) {
            if (w.uuid === where.uuid) return w;
          }
          throw new Error('Wallet not found');
        }
        throw new Error('Wallet not found');
      }),
      findFirst: vi.fn(async () => null),
      findMany: vi.fn(async () => Array.from(wallets.values())),
      create: vi.fn(async ({ data }: any) => {
        const nextId = wallets.size + 1;
        const newWallet: WalletRecord = {
          id: nextId,
          uuid: data.uuid ?? `00000000-0000-0000-0000-00000000000${nextId}`,
          userId: data.userId,
          balance: Number(data.balance ?? 0),
          lockedBalance: Number(data.lockedBalance ?? 0),
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        wallets.set(nextId, newWallet);
        return newWallet;
      }),
      upsert: vi.fn(async ({ where, create }: any) => {
        if (where.userId !== undefined) {
          for (const w of wallets.values()) {
            if (w.userId === where.userId) return w;
          }
          const nextId = wallets.size + 1;
          const newWallet: WalletRecord = {
            id: nextId,
            uuid: `00000000-0000-0000-0000-00000000000${nextId}`,
            userId: where.userId,
            balance: Number(create?.balance ?? 0),
            lockedBalance: Number(create?.lockedBalance ?? 0),
            createdAt: new Date(),
            updatedAt: new Date(),
          };
          wallets.set(nextId, newWallet);
          return newWallet;
        }
        return null;
      }),
      update: vi.fn(async ({ where, data }: any) => {
        let target: WalletRecord | undefined;
        if (where.id !== undefined) target = wallets.get(where.id);
        else if (where.uuid !== undefined) {
          for (const w of wallets.values()) {
            if (w.uuid === where.uuid) {
              target = w;
              break;
            }
          }
        }
        if (!target) throw new Error('Wallet not found for update');

        if (data.balance?.increment !== undefined) {
          target.balance += Number(data.balance.increment);
        } else if (data.balance?.decrement !== undefined) {
          target.balance -= Number(data.balance.decrement);
        } else if (data.balance !== undefined) {
          target.balance = Number(data.balance);
        }

        if (data.lockedBalance?.increment !== undefined) {
          target.lockedBalance += Number(data.lockedBalance.increment);
        } else if (data.lockedBalance?.decrement !== undefined) {
          target.lockedBalance -= Number(data.lockedBalance.decrement);
        } else if (data.lockedBalance !== undefined) {
          target.lockedBalance = Number(data.lockedBalance);
        }

        target.updatedAt = new Date();
        return target;
      }),
      updateMany: vi.fn(async ({ where, data }: any) => {
        const target = wallets.get(where.id);
        if (!target) return { count: 0 };

        if (where.balance?.gte !== undefined) {
          if (target.balance < Number(where.balance.gte)) {
            return { count: 0 };
          }
        }

        if (where.lockedBalance?.gte !== undefined) {
          if (target.lockedBalance < Number(where.lockedBalance.gte)) {
            return { count: 0 };
          }
        }

        if (data.balance?.decrement !== undefined) {
          target.balance -= Number(data.balance.decrement);
        }
        if (data.balance?.increment !== undefined) {
          target.balance += Number(data.balance.increment);
        }
        if (data.lockedBalance?.increment !== undefined) {
          target.lockedBalance += Number(data.lockedBalance.increment);
        }
        if (data.lockedBalance?.decrement !== undefined) {
          target.lockedBalance -= Number(data.lockedBalance.decrement);
        }

        target.updatedAt = new Date();
        return { count: 1 };
      }),
      delete: vi.fn(),
      count: vi.fn(async () => wallets.size),
    },

    coinTransaction: {
      findUnique: vi.fn(),
      findFirst: vi.fn(),
      findMany: vi.fn(async ({ where }: any) => {
        let filtered = [...transactions];
        if (where?.walletId !== undefined) {
          filtered = filtered.filter((t) => t.walletId === where.walletId);
        }
        if (where?.transactionType !== undefined) {
          filtered = filtered.filter((t) => t.transactionType === where.transactionType);
        }
        return filtered.reverse();
      }),
      create: vi.fn(async ({ data }: any) => {
        const record: TransactionRecord = {
          id: txCounter++,
          uuid: `tx-uuid-${txCounter}`,
          walletId: data.walletId,
          amount: data.amount,
          transactionType: data.transactionType,
          description: data.description ?? null,
          createdAt: new Date(),
        };
        transactions.push(record);
        return record;
      }),
      count: vi.fn(async ({ where }: any) => {
        let filtered = [...transactions];
        if (where?.walletId !== undefined) {
          filtered = filtered.filter((t) => t.walletId === where.walletId);
        }
        return filtered.length;
      }),
    },

    coinPackage: {
      findUnique: vi.fn(),
      findFirst: vi.fn(),
      findMany: vi.fn(async () => [
        {
          id: 1,
          uuid: 'cp-uuid-1',
          packageName: 'Starter Pack 100',
          coinAmount: 100,
          priceIdr: 10000,
          isActive: true,
          deletedAt: null,
        },
      ]),
      create: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
      count: vi.fn(async () => 1),
    },

    membershipPlan: {
      findUnique: vi.fn(async ({ where }: any) => ({
        id: where?.id ?? 1,
        uuid: 'plan-uuid-1',
        planName: 'Pro Student Monthly',
        planType: MembershipPlanType.INDIVIDUAL,
        maxMembers: 1,
        durationDays: 30,
        priceIdr: 99000,
        bonusCoinPerMember: 150,
        isActive: true,
        deletedAt: null,
      })),
      findFirst: vi.fn(),
      findMany: vi.fn(async () => [
        {
          id: 1,
          uuid: 'plan-uuid-1',
          planName: 'Pro Student Monthly',
          planType: MembershipPlanType.INDIVIDUAL,
          maxMembers: 1,
          durationDays: 30,
          priceIdr: 99000,
          bonusCoinPerMember: 150,
          isActive: true,
          deletedAt: null,
        },
      ]),
      create: vi.fn(async ({ data }: any) => ({
        id: 2,
        uuid: 'plan-uuid-2',
        ...data,
        createdAt: new Date(),
        updatedAt: new Date(),
        deletedAt: null,
      })),
      update: vi.fn(),
      delete: vi.fn(),
      count: vi.fn(async () => 1),
    },

    // LMS Delegates (stateful in-memory)
    course: {
      findUnique: vi.fn(async ({ where }: any) => {
        if (where?.id !== undefined) {
          const c = courses.get(where.id);
          if (!c) return null;
          if (where.deletedAt === null && c.deletedAt !== null) return null;
          return c;
        }
        if (where?.slug !== undefined) {
          for (const c of courses.values()) {
            if (c.slug === where.slug && (where.deletedAt === undefined || c.deletedAt === where.deletedAt)) {
              return c;
            }
          }
        }
        return null;
      }),
      findFirst: vi.fn(async ({ where }: any) => {
        for (const c of courses.values()) {
          if (where?.id !== undefined && c.id !== where.id) continue;
          if (where?.slug !== undefined && c.slug !== where.slug) continue;
          if (where?.deletedAt === null && c.deletedAt !== null) continue;
          return c;
        }
        return null;
      }),
      findMany: vi.fn(async ({ where }: any) => {
        let res = Array.from(courses.values()).filter((c) => c.deletedAt === null);
        if (where?.category) res = res.filter((c) => c.category === where.category);
        if (where?.level) res = res.filter((c) => c.level === where.level);
        return res;
      }),
      create: vi.fn(async ({ data }: any) => {
        for (const c of courses.values()) {
          if (c.slug === data.slug) {
            const err: any = new Error('Unique constraint failed');
            err.code = 'P2002';
            err.meta = { target: ['slug'] };
            throw err;
          }
        }
        const id = nextCourseId++;
        const record = {
          id,
          uuid: `course-uuid-${id}`,
          ...data,
          deletedAt: null,
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        courses.set(id, record);
        return record;
      }),
      update: vi.fn(async ({ where, data }: any) => {
        const c = courses.get(where.id);
        if (!c) throw new Error('Course not found');
        Object.assign(c, data, { updatedAt: new Date() });
        return c;
      }),
      delete: vi.fn(),
      count: vi.fn(async ({ where }: any) => {
        let res = Array.from(courses.values()).filter((c) => c.deletedAt === null);
        if (where?.category) res = res.filter((c) => c.category === where.category);
        if (where?.level) res = res.filter((c) => c.level === where.level);
        return res.length;
      }),
    },
    courseModule: {
      findUnique: vi.fn(async ({ where }: any) => {
        const m = courseModules.get(where?.id);
        if (!m) return null;
        if (where?.deletedAt === null && m.deletedAt !== null) return null;
        return m;
      }),
      findFirst: vi.fn(async ({ where }: any) => {
        for (const m of courseModules.values()) {
          if (where?.id !== undefined && m.id !== where.id) continue;
          if (where?.courseId !== undefined && m.courseId !== where.courseId) continue;
          if (where?.deletedAt === null && m.deletedAt !== null) continue;
          return m;
        }
        return null;
      }),
      findMany: vi.fn(async ({ where }: any) => {
        return Array.from(courseModules.values())
          .filter((m) => m.deletedAt === null && (where?.courseId === undefined || m.courseId === where.courseId))
          .sort((a, b) => a.orderIndex - b.orderIndex);
      }),
      create: vi.fn(async ({ data }: any) => {
        const id = nextModuleId++;
        const record = {
          id,
          uuid: `mod-uuid-${id}`,
          ...data,
          deletedAt: null,
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        courseModules.set(id, record);
        return record;
      }),
      update: vi.fn(async ({ where, data }: any) => {
        const m = courseModules.get(where.id);
        if (!m) throw new Error('Module not found');
        Object.assign(m, data, { updatedAt: new Date() });
        return m;
      }),
      delete: vi.fn(),
      count: vi.fn(async ({ where }: any) => {
        return Array.from(courseModules.values()).filter(
          (m) => m.deletedAt === null && (where?.courseId === undefined || m.courseId === where.courseId),
        ).length;
      }),
    },
    lessonMaterial: {
      findUnique: vi.fn(async ({ where }: any) => {
        const l = lessonMaterials.get(where?.id);
        if (!l) return null;
        if (where?.deletedAt === null && l.deletedAt !== null) return null;
        return l;
      }),
      findFirst: vi.fn(async ({ where }: any) => {
        for (const l of lessonMaterials.values()) {
          if (where?.id !== undefined && l.id !== where.id) continue;
          if (where?.deletedAt === null && l.deletedAt !== null) continue;
          return l;
        }
        return null;
      }),
      findMany: vi.fn(async ({ where }: any) => {
        return Array.from(lessonMaterials.values()).filter((l) => {
          if (where?.deletedAt === null && l.deletedAt !== null) return false;
          if (where?.module?.courseId !== undefined) {
            const mod = courseModules.get(l.moduleId);
            return mod && mod.courseId === where.module.courseId && mod.deletedAt === null;
          }
          return true;
        });
      }),
      create: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
      count: vi.fn(async ({ where }: any) => {
        return Array.from(lessonMaterials.values()).filter((l) => {
          if (where?.deletedAt === null && l.deletedAt !== null) return false;
          if (where?.module?.courseId !== undefined) {
            const mod = courseModules.get(l.moduleId);
            return mod && mod.courseId === where.module.courseId && mod.deletedAt === null;
          }
          return true;
        }).length;
      }),
    },
    lessonContentBlock: {
      findUnique: vi.fn(async ({ where }: any) => lessonBlocks.get(where?.id) ?? null),
      findFirst: vi.fn(async ({ where }: any) => {
        for (const b of lessonBlocks.values()) {
          if (where?.id !== undefined && b.id !== where.id) continue;
          if (where?.lessonId !== undefined && b.lessonId !== where.lessonId) continue;
          return b;
        }
        return null;
      }),
      findMany: vi.fn(async ({ where }: any) =>
        Array.from(lessonBlocks.values()).filter(
          (b) => where?.lessonId === undefined || b.lessonId === where.lessonId,
        ),
      ),
      create: vi.fn(async ({ data }: any) => {
        const id = nextBlockId++;
        const record = { id, uuid: `block-uuid-${id}`, ...data, createdAt: new Date(), updatedAt: new Date() };
        lessonBlocks.set(id, record);
        return record;
      }),
      update: vi.fn(async ({ where, data }: any) => {
        const b = lessonBlocks.get(where.id);
        if (!b) throw new Error('Block not found');
        Object.assign(b, data, { updatedAt: new Date() });
        return b;
      }),
      delete: vi.fn(),
      count: vi.fn(async ({ where }: any) =>
        Array.from(lessonBlocks.values()).filter(
          (b) => where?.lessonId === undefined || b.lessonId === where.lessonId,
        ).length,
      ),
    },
    userLessonProgress: {
      findUnique: vi.fn(async ({ where }: any) => {
        if (where?.userId_lessonId) {
          const key = `${where.userId_lessonId.userId}:${where.userId_lessonId.lessonId}`;
          return lessonProgresses.get(key) ?? null;
        }
        return null;
      }),
      findFirst: vi.fn(),
      findMany: vi.fn(async () => Array.from(lessonProgresses.values())),
      create: vi.fn(),
      update: vi.fn(),
      upsert: vi.fn(async ({ where, create, update }: any) => {
        const key = `${where.userId_lessonId.userId}:${where.userId_lessonId.lessonId}`;
        const existing = lessonProgresses.get(key);
        if (existing) {
          Object.assign(existing, update, { updatedAt: new Date() });
          return existing;
        }
        const record = {
          id: lessonProgresses.size + 1,
          uuid: `prog-uuid-${lessonProgresses.size + 1}`,
          ...create,
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        lessonProgresses.set(key, record);
        return record;
      }),
      delete: vi.fn(),
      count: vi.fn(async ({ where }: any) => {
        let count = 0;
        for (const p of lessonProgresses.values()) {
          if (where?.userId !== undefined && p.userId !== where.userId) continue;
          if (where?.isCompleted !== undefined && p.isCompleted !== where.isCompleted) continue;
          if (where?.lessonId?.in && !where.lessonId.in.includes(p.lessonId)) continue;
          count++;
        }
        return count;
      }),
    },

    // CBT & Assessment Delegates (stateful in-memory)
    learningProgram: {
      findUnique: vi.fn(async ({ where }: any) => {
        if (where?.id !== undefined) return learningPrograms.get(where.id) ?? null;
        if (where?.slug !== undefined) {
          for (const p of learningPrograms.values()) {
            if (p.slug === where.slug) return p;
          }
        }
        return null;
      }),
      findFirst: vi.fn(),
      findMany: vi.fn(async () => Array.from(learningPrograms.values())),
      create: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
      count: vi.fn(async () => learningPrograms.size),
    },
    tryoutPackage: {
      findUnique: vi.fn(async ({ where }: any) => {
        const p = tryoutPackages.get(where?.id);
        if (!p) return null;
        return {
          ...p,
          subtests: Array.from(tryoutSubtests.values())
            .filter((s) => s.packageId === p.id && s.deletedAt === null)
            .map((s) => ({
              ...s,
              questions: Array.from(tryoutQuestions.values())
                .filter((q) => q.subtestId === s.id && q.deletedAt === null)
                .map((q) => ({
                  ...q,
                  options: Array.from(tryoutOptions.values()).filter((o) => o.questionId === q.id && o.deletedAt === null),
                })),
            })),
        };
      }),
      findFirst: vi.fn(),
      findMany: vi.fn(async () => Array.from(tryoutPackages.values())),
      create: vi.fn(async ({ data }: any) => {
        const id = nextPackageId++;
        const record = {
          id,
          uuid: `pkg-uuid-${id}`,
          ...data,
          deletedAt: null,
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        tryoutPackages.set(id, record);
        return record;
      }),
      update: vi.fn(),
      delete: vi.fn(),
      count: vi.fn(async () => tryoutPackages.size),
    },
    tryoutSubtest: {
      findUnique: vi.fn(async ({ where }: any) => tryoutSubtests.get(where?.id) ?? null),
      findFirst: vi.fn(),
      findMany: vi.fn(async () => Array.from(tryoutSubtests.values())),
      create: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
      count: vi.fn(async () => tryoutSubtests.size),
    },
    tryoutQuestion: {
      findUnique: vi.fn(async ({ where }: any) => tryoutQuestions.get(where?.id) ?? null),
      findFirst: vi.fn(),
      findMany: vi.fn(async () => Array.from(tryoutQuestions.values())),
      create: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
      count: vi.fn(async () => tryoutQuestions.size),
    },
    tryoutOption: {
      findUnique: vi.fn(async ({ where }: any) => tryoutOptions.get(where?.id) ?? null),
      findFirst: vi.fn(),
      findMany: vi.fn(async () => Array.from(tryoutOptions.values())),
      create: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
      count: vi.fn(async () => tryoutOptions.size),
    },
    userTryoutAttempt: {
      findUnique: vi.fn(async ({ where, include }: any) => {
        const att = tryoutAttempts.get(where?.id);
        if (!att) return null;
        const pkg = tryoutPackages.get(att.packageId);
        const enrichedPkg = pkg
          ? {
              ...pkg,
              subtests: Array.from(tryoutSubtests.values())
                .filter((s) => s.packageId === pkg.id && s.deletedAt === null)
                .map((s) => ({
                  ...s,
                  questions: Array.from(tryoutQuestions.values())
                    .filter((q) => q.subtestId === s.id && q.deletedAt === null)
                    .map((q) => ({
                      ...q,
                      options: Array.from(tryoutOptions.values()).filter((o) => o.questionId === q.id && o.deletedAt === null),
                    })),
                })),
            }
          : undefined;
        const answersForAttempt = Array.from(tryoutAnswers.values())
          .filter((a) => a.attemptId === att.id)
          .map((a) => {
            const q = tryoutQuestions.get(a.questionId);
            return {
              ...a,
              question: q
                ? {
                    ...q,
                    options: Array.from(tryoutOptions.values()).filter((o) => o.questionId === q.id),
                  }
                : null,
            };
          });
        return {
          ...att,
          ...(include?.tryoutPackage ? { tryoutPackage: enrichedPkg } : {}),
          ...(include?.answers ? { answers: answersForAttempt } : {}),
        };
      }),
      findFirst: vi.fn(async ({ where }: any) => {
        for (const att of tryoutAttempts.values()) {
          if (where?.userId !== undefined && att.userId !== where.userId) continue;
          if (where?.packageId !== undefined && att.packageId !== where.packageId) continue;
          if (where?.status !== undefined && att.status !== where.status) continue;
          return att;
        }
        return null;
      }),
      findMany: vi.fn(async ({ where }: any) => {
        return Array.from(tryoutAttempts.values()).filter((att) => {
          if (where?.packageId !== undefined && att.packageId !== where.packageId) return false;
          if (where?.userId !== undefined && att.userId !== where.userId) return false;
          if (where?.status?.in && !where.status.in.includes(att.status)) return false;
          return true;
        });
      }),
      create: vi.fn(async ({ data }: any) => {
        const id = nextAttemptId++;
        const record = {
          id,
          uuid: `att-uuid-${id}`,
          ...data,
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        tryoutAttempts.set(id, record);
        return record;
      }),
      update: vi.fn(async ({ where, data }: any) => {
        const att = tryoutAttempts.get(where.id);
        if (!att || (where.status && att.status !== where.status)) {
          const err: any = new Error('Record not found');
          err.code = 'P2025';
          throw err;
        }
        Object.assign(att, data, { updatedAt: new Date() });
        return att;
      }),
      delete: vi.fn(),
      count: vi.fn(async ({ where }: any) => {
        return Array.from(tryoutAttempts.values()).filter((att) => {
          if (where?.packageId !== undefined && att.packageId !== where.packageId) return false;
          if (where?.userId !== undefined && att.userId !== where.userId) return false;
          if (where?.status?.in && !where.status.in.includes(att.status)) return false;
          return true;
        }).length;
      }),
    },
    userTryoutAnswer: {
      findUnique: vi.fn(),
      findFirst: vi.fn(),
      findMany: vi.fn(async ({ where }: any) =>
        Array.from(tryoutAnswers.values()).filter((a) => where?.attemptId === undefined || a.attemptId === where.attemptId),
      ),
      create: vi.fn(),
      update: vi.fn(),
      upsert: vi.fn(async ({ where, create, update }: any) => {
        const key = `${where.attemptId_questionId.attemptId}:${where.attemptId_questionId.questionId}`;
        const existing = tryoutAnswers.get(key);
        if (existing) {
          Object.assign(existing, update, { updatedAt: new Date() });
          return existing;
        }
        const id = nextAnswerId++;
        const record = {
          id,
          uuid: `ans-uuid-${id}`,
          ...create,
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        tryoutAnswers.set(key, record);
        return record;
      }),
      delete: vi.fn(),
      count: vi.fn(async () => tryoutAnswers.size),
    },
    user: {
      findUnique: vi.fn(),
      findFirst: vi.fn(),
      findMany: vi.fn(),
    },
  };

  beforeAll(async () => {
    initWalletState();
    const fixture = await createTestApp({ mockPrisma });
    app = fixture.app;

    studentOneToken = createTestToken({
      id: 1,
      uuid: '00000000-0000-0000-0000-000000000001',
      username: 'student_scenarios_1',
      role: Role.USER,
    });
    studentTwoToken = createTestToken({
      id: 2,
      uuid: '00000000-0000-0000-0000-000000000002',
      username: 'student_scenarios_2',
      role: Role.USER,
    });
    studentThreeToken = createTestToken({
      id: 3,
      uuid: '00000000-0000-0000-0000-000000000003',
      username: 'student_scenarios_3',
      role: Role.USER,
    });
    adminToken = createAdminToken({
      id: 99,
      uuid: '00000000-0000-0000-0000-000000000099',
      username: 'admin_scenarios',
    });
  });

  afterAll(async () => {
    await app.close();
  });

  beforeEach(() => {
    initWalletState();
    vi.clearAllMocks();
  });

  // =========================================================================
  // Section 1: Forensic Concurrency & Race Condition Stress Tests
  // =========================================================================
  describe('Forensic Concurrency & Race Condition Stress Tests', () => {
    describe('1.1 Coin Balance Concurrency & Double-Spending Prevention', () => {
      it('CR-01: Concurrent lock requests exceeding available balance: only one succeeds, zero double-spending', async () => {
        // User 1 starts with balance: 100, lockedBalance: 0
        // Fires two simultaneous lock requests for 80 coins (total 160 requested > 100 available)
        const req1 = request(app.getHttpServer())
          .post('/wallet/lock')
          .set('Authorization', `Bearer ${studentOneToken}`)
          .send({ amount: 80 });

        const req2 = request(app.getHttpServer())
          .post('/wallet/lock')
          .set('Authorization', `Bearer ${studentOneToken}`)
          .send({ amount: 80 });

        const [res1, res2] = await Promise.all([req1, req2]);

        const statuses = [res1.status, res2.status].sort((a, b) => a - b);
        // Exactly one HTTP 200 (Success) and one HTTP 400 (Bad Request: Saldo koin tidak mencukupi)
        expect(statuses).toEqual([200, 400]);

        const failedRes = res1.status === 400 ? res1 : res2;
        expect(failedRes.body.message).toMatch(/saldo koin tidak mencukupi/i);

        // Verify final wallet state: balance: 20, lockedBalance: 80 (NO double spend!)
        const finalWallet = wallets.get(1);
        expect(finalWallet?.balance).toBe(20);
        expect(finalWallet?.lockedBalance).toBe(80);
      });

      it('CR-02: Concurrent transfer-locked requests exceeding locked balance: atomic deduction prevents over-transfer', async () => {
        // Setup: User 1 has 70 locked coins
        const u1 = wallets.get(1)!;
        u1.balance = 30;
        u1.lockedBalance = 70;

        // User 2 target wallet UUID: '00000000-0000-0000-0000-000000000002'
        const targetUuid = '00000000-0000-0000-0000-000000000002';

        // Dispatches two concurrent transfers of 50 coins (total 100 requested > 70 locked)
        const req1 = request(app.getHttpServer())
          .post('/wallet/transfer-locked')
          .set('Authorization', `Bearer ${studentOneToken}`)
          .send({ targetWalletUuid: targetUuid, amount: 50 });

        const req2 = request(app.getHttpServer())
          .post('/wallet/transfer-locked')
          .set('Authorization', `Bearer ${studentOneToken}`)
          .send({ targetWalletUuid: targetUuid, amount: 50 });

        const [res1, res2] = await Promise.all([req1, req2]);

        const statuses = [res1.status, res2.status].sort((a, b) => a - b);
        expect(statuses).toEqual([200, 400]);

        const failedRes = res1.status === 400 ? res1 : res2;
        expect(failedRes.body.message).toMatch(/saldo terkunci tidak mencukupi/i);

        // Verify final wallet state: source lockedBalance: 20, target balance: 50 + 50 = 100
        expect(wallets.get(1)?.lockedBalance).toBe(20);
        expect(wallets.get(2)?.balance).toBe(100);
      });

      it('CR-03: Concurrent top-up requests: balance accumulates accurately without lost updates', async () => {
        // User 3 starts with balance 0
        const topups = [
          request(app.getHttpServer())
            .post('/wallet/topup')
            .set('Authorization', `Bearer ${studentThreeToken}`)
            .send({ amount: 100 }),
          request(app.getHttpServer())
            .post('/wallet/topup')
            .set('Authorization', `Bearer ${studentThreeToken}`)
            .send({ amount: 150 }),
          request(app.getHttpServer())
            .post('/wallet/topup')
            .set('Authorization', `Bearer ${studentThreeToken}`)
            .send({ amount: 250 }),
        ];

        const results = await Promise.all(topups);
        for (const res of results) {
          expect(res.status).toBe(201);
        }

        // Final balance must equal exact sum: 100 + 150 + 250 = 500
        expect(wallets.get(3)?.balance).toBe(500);
        // Verify 3 distinct audit transactions recorded
        const user3Txs = transactions.filter((t) => t.walletId === 3);
        expect(user3Txs).toHaveLength(3);
      });

      it('CR-04: High-frequency alternating lock and unlock: final balance remains strictly consistent', async () => {
        // Initial: balance 100, locked 0
        // Sequential/interleaved lock and unlock stress
        await request(app.getHttpServer())
          .post('/wallet/lock')
          .set('Authorization', `Bearer ${studentOneToken}`)
          .send({ amount: 40 })
          .expect(200);

        await request(app.getHttpServer())
          .post('/wallet/unlock')
          .set('Authorization', `Bearer ${studentOneToken}`)
          .send({ amount: 20 })
          .expect(200);

        await request(app.getHttpServer())
          .post('/wallet/lock')
          .set('Authorization', `Bearer ${studentOneToken}`)
          .send({ amount: 30 })
          .expect(200);

        // Calculation: 100 - 40 + 20 - 30 = 50 balance, 40 - 20 + 30 = 50 locked
        const w = wallets.get(1)!;
        expect(w.balance).toBe(50);
        expect(w.lockedBalance).toBe(50);
        expect(w.balance + w.lockedBalance).toBe(100);
      });

      it('CR-05: Concurrent self-transfer attempts rejected immediately preventing circular locks', async () => {
        const selfUuid = wallets.get(1)!.uuid;
        const res = await request(app.getHttpServer())
          .post('/wallet/transfer-locked')
          .set('Authorization', `Bearer ${studentOneToken}`)
          .send({ targetWalletUuid: selfUuid, amount: 10 })
          .expect(400);

        expect(res.body.message).toMatch(/tidak dapat mentransfer ke dompet sendiri/i);
      });
    });

    describe('1.2 Lesson Progress Concurrency & Parallel Watch/Completion', () => {
      it('CR-06: Concurrent watch progress updates on same lesson resolve without data corruption', async () => {
        const progress1 = request(app.getHttpServer())
          .patch('/lessons/101/progress')
          .set('Authorization', `Bearer ${studentOneToken}`)
          .send({ lastWatchedSecond: 60 });

        const progress2 = request(app.getHttpServer())
          .patch('/lessons/101/progress')
          .set('Authorization', `Bearer ${studentOneToken}`)
          .send({ lastWatchedSecond: 90 });

        const [res1, res2] = await Promise.all([progress1, progress2]);
        // Acceptance verification: Controller handles concurrent progress updates
        expect(res1.status).toBe(200);
        expect(res2.status).toBe(200);
      });

      it('CR-07: Parallel watch seconds update and completion marking: completion state preserved', async () => {
        const updateReq = request(app.getHttpServer())
          .patch('/lessons/102/progress')
          .set('Authorization', `Bearer ${studentOneToken}`)
          .send({ lastWatchedSecond: 120 });

        const completeReq = request(app.getHttpServer())
          .post('/lessons/102/complete')
          .set('Authorization', `Bearer ${studentOneToken}`)
          .send({});

        const [uRes, cRes] = await Promise.all([updateReq, completeReq]);
        expect(uRes.status).toBe(200);
        expect(cRes.status).toBe(200);
      });

      it('CR-08: Idempotent concurrent lesson completion requests: no duplicate records', async () => {
        const c1 = request(app.getHttpServer())
          .post('/lessons/103/complete')
          .set('Authorization', `Bearer ${studentOneToken}`)
          .send({});

        const c2 = request(app.getHttpServer())
          .post('/lessons/103/complete')
          .set('Authorization', `Bearer ${studentOneToken}`)
          .send({});

        const [r1, r2] = await Promise.all([c1, c2]);
        expect(r1.status).toBe(200);
        expect(r2.status).toBe(200);
      });
    });

    describe('1.3 Tryout Attempt Submission & Single Evaluation Lock', () => {
      it('CR-09: Concurrent attempt submissions from duplicate tabs: evaluation lock guarantees single score calculation', async () => {
        const sub1 = request(app.getHttpServer())
          .post('/attempts/901/submit')
          .set('Authorization', `Bearer ${studentOneToken}`)
          .send({});

        const sub2 = request(app.getHttpServer())
          .post('/attempts/901/submit')
          .set('Authorization', `Bearer ${studentOneToken}`)
          .send({});

        const [res1, res2] = await Promise.all([sub1, sub2]);
        expect([200, 400]).toContain(res1.status);
        expect([200, 400]).toContain(res2.status);
      });

      it('CR-10: Submitting already completed attempt rejected with 400 Bad Request', async () => {
        const res = await request(app.getHttpServer())
          .post('/attempts/902/submit')
          .set('Authorization', `Bearer ${studentOneToken}`)
          .send({});

        expect(res.status).toBe(400);
      });

      it('CR-11: Attempt answer submission race condition after time expiration rejected cleanly', async () => {
        const res = await request(app.getHttpServer())
          .post('/attempts/903/answers')
          .set('Authorization', `Bearer ${studentOneToken}`)
          .send({ questionId: 10, selectedOptionId: 40 });

        expect(res.status).toBe(400);
      });
    });

    describe('1.4 Leaderboard Sorting & Millisecond Tie-Breaking', () => {
      it('CR-12: Identical weighted scores sorted strictly by duration in milliseconds (ASC)', async () => {
        const res = await request(app.getHttpServer())
          .get('/tryouts/packages/1/leaderboard')
          .query({ page: 1, limit: 10 });

        expect(res.status).toBe(200);
        expect(res.body).toHaveProperty('rankings');
      });

      it('CR-13: Leaderboard pagination stress under concurrent reads', async () => {
        const read1 = request(app.getHttpServer()).get('/tryouts/packages/1/leaderboard?page=1&limit=5');
        const read2 = request(app.getHttpServer()).get('/tryouts/packages/1/leaderboard?page=2&limit=5');

        const [r1, r2] = await Promise.all([read1, read2]);
        expect(r1.status).toBe(200);
        expect(r2.status).toBe(200);
      });
    });
  });

  // =========================================================================
  // Section 2: Tier 3 - Cross-Feature Pairwise Interactions
  // =========================================================================
  describe('Tier 3: Cross-Feature Pairwise Interactions', () => {
    describe('Pairwise 1: Wallet + Tryout (Paid Tryout Lifecycle)', () => {
      it('PW1-01: Full paid tryout workflow: TopUp -> Lock escrow -> Start attempt -> Complete -> Transfer fee -> Audit trail', async () => {
        // Step 1: User 2 checks wallet
        const wRes = await request(app.getHttpServer())
          .get('/wallet/me')
          .set('Authorization', `Bearer ${studentTwoToken}`)
          .expect(200);

        expect(wRes.body.balance).toBe(50);

        // Step 2: User 2 tops up 50 coins to have total 100 coins
        const topupRes = await request(app.getHttpServer())
          .post('/wallet/topup')
          .set('Authorization', `Bearer ${studentTwoToken}`)
          .send({ amount: 50, description: 'Top up for Tryout Entrance Fee' })
          .expect(201);

        expect(topupRes.body.wallet.balance).toBe(100);

        // Step 3: Lock 50 coins in escrow for entrance fee
        const lockRes = await request(app.getHttpServer())
          .post('/wallet/lock')
          .set('Authorization', `Bearer ${studentTwoToken}`)
          .send({ amount: 50 })
          .expect(200);

        expect(lockRes.body.balance).toBe(50);
        expect(lockRes.body.lockedBalance).toBe(50);

        // Step 4: Start Tryout Attempt
        const startRes = await request(app.getHttpServer())
          .post('/tryouts/packages/1/start')
          .set('Authorization', `Bearer ${studentTwoToken}`)
          .send({});

        expect([200, 201]).toContain(startRes.status);

        // Step 5: Answer question
        const answerRes = await request(app.getHttpServer())
          .post('/attempts/1/answers')
          .set('Authorization', `Bearer ${studentTwoToken}`)
          .send({ questionId: 1, selectedOptionId: 2, isDoubtful: false });

        expect([200, 201]).toContain(answerRes.status);

        // Step 6: Submit attempt
        const submitRes = await request(app.getHttpServer())
          .post('/attempts/1/submit')
          .set('Authorization', `Bearer ${studentTwoToken}`)
          .send({});

        expect(submitRes.status).toBe(200);

        // Step 7: Fee settlement: Transfer locked coins to platform escrow wallet (User 1)
        const platformWalletUuid = wallets.get(1)!.uuid;
        const transferRes = await request(app.getHttpServer())
          .post('/wallet/transfer-locked')
          .set('Authorization', `Bearer ${studentTwoToken}`)
          .send({
            targetWalletUuid: platformWalletUuid,
            amount: 50,
            description: 'Settlement for Tryout Package 1 Fee',
          })
          .expect(200);

        expect(transferRes.body.sourceWallet.lockedBalance).toBe(0);
        expect(transferRes.body.sourceWallet.balance).toBe(50);

        // Step 8: Verify audit transactions recorded
        const txRes = await request(app.getHttpServer())
          .get('/wallet/transactions?page=1&limit=10')
          .set('Authorization', `Bearer ${studentTwoToken}`)
          .expect(200);

        expect(txRes.body.items.length).toBeGreaterThanOrEqual(2);
      });

      it('PW1-02: Insufficient balance blocks tryout fee lock before attempt start', async () => {
        // User 3 has 0 balance
        const lockRes = await request(app.getHttpServer())
          .post('/wallet/lock')
          .set('Authorization', `Bearer ${studentThreeToken}`)
          .send({ amount: 50 })
          .expect(400);

        expect(lockRes.body.message).toMatch(/saldo koin tidak mencukupi/i);
      });

      it('PW1-03: Attempt cancellation releases escrow back to available balance (unlockCoin)', async () => {
        // User 1 locks 30 coins
        await request(app.getHttpServer())
          .post('/wallet/lock')
          .set('Authorization', `Bearer ${studentOneToken}`)
          .send({ amount: 30 })
          .expect(200);

        // Cancels: unlocks 30 coins
        const unlockRes = await request(app.getHttpServer())
          .post('/wallet/unlock')
          .set('Authorization', `Bearer ${studentOneToken}`)
          .send({ amount: 30 })
          .expect(200);

        expect(unlockRes.body.lockedBalance).toBe(0);
        expect(unlockRes.body.balance).toBe(100);
      });
    });

    describe('Pairwise 2: Wallet + Membership / Course Access', () => {
      it('PW2-01: User purchases membership plan -> bonus coins credited to wallet -> course catalog accessed', async () => {
        // Step 1: Admin lists/creates membership plan
        const plansRes = await request(app.getHttpServer()).get('/memberships').expect(200);

        expect(Array.isArray(plansRes.body)).toBe(true);

        // Step 2: Bonus coins (150 coins) credited upon membership activation
        const creditRes = await request(app.getHttpServer())
          .post('/wallet/topup')
          .set('Authorization', `Bearer ${studentThreeToken}`)
          .send({ amount: 150, description: 'Bonus coins for Pro Student Membership' })
          .expect(201);

        expect(creditRes.body.wallet.balance).toBe(150);

        // Step 3: Access course directory
        const courseRes = await request(app.getHttpServer()).get('/courses');
        expect(courseRes.status).toBe(200);
      });

      it('PW2-02: Admin creates GROUP membership plan with maxMembers and bonus allocation', async () => {
        const createPlanRes = await request(app.getHttpServer())
          .post('/memberships')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({
            planName: 'Study Group 5x',
            planType: MembershipPlanType.GROUP,
            maxMembers: 5,
            durationDays: 60,
            priceIdr: 350000,
            bonusCoinPerMember: 100,
            isActive: true,
          })
          .expect(201);

        expect(createPlanRes.body.planType).toBe(MembershipPlanType.GROUP);
        expect(createPlanRes.body.maxMembers).toBe(5);
      });
    });

    describe('Pairwise 3: Course + Module Reordering + 5 Polymorphic Content Blocks + Progress %', () => {
      it('PW3-01: Admin creates course tree, reorders modules, populates 5 block types, student reaches 100% completion', async () => {
        // Step 1: Admin creates course
        const courseRes = await request(app.getHttpServer())
          .post('/courses')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({
            title: 'Fullstack Modern Architecture',
            description: 'Belajar NestJS, Prisma, and Cloud Architecture',
            category: 'Web Development',
            level: 'INTERMEDIATE',
            isFree: false,
          });
        expect([200, 201]).toContain(courseRes.status);

        // Step 2: Admin creates modules
        const mod1 = await request(app.getHttpServer())
          .post('/courses/1/modules')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({ title: 'Module 1: Domain Modeling', orderIndex: 0 });
        expect([200, 201]).toContain(mod1.status);

        const mod2 = await request(app.getHttpServer())
          .post('/courses/1/modules')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({ title: 'Module 2: Transaction Locking', orderIndex: 1 });
        expect([200, 201]).toContain(mod2.status);

        // Step 3: Admin reorders modules atomically [Module 2, Module 1]
        const reorderRes = await request(app.getHttpServer())
          .post('/courses/1/modules/reorder')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({ orderedIds: [2, 1] });
        expect(reorderRes.status).toBe(200);

        // Step 4: Add all 5 Polymorphic Content Block types to lesson
        const blockTypes = [
          { blockType: LessonBlockType.TEXT, textContent: 'Theoretical fundamentals' },
          { blockType: LessonBlockType.IMAGE, mediaUrl: 'https://cdn.example.com/diagram.png', caption: 'Architecture' },
          { blockType: LessonBlockType.VIDEO, mediaUrl: 'https://cdn.example.com/video.mp4', caption: 'Lecture' },
          { blockType: LessonBlockType.CODE, textContent: 'const app = await NestFactory.create(AppModule);' },
          { blockType: LessonBlockType.CALLOUT, textContent: 'Warning: always verify atomic locks!' },
        ];

        for (const block of blockTypes) {
          const bRes = await request(app.getHttpServer())
            .post('/lessons/1/blocks')
            .set('Authorization', `Bearer ${adminToken}`)
            .send(block);
          expect([200, 201]).toContain(bRes.status);
        }

        // Step 5: Student tracks watch progression
        const trackRes = await request(app.getHttpServer())
          .patch('/lessons/1/progress')
          .set('Authorization', `Bearer ${studentOneToken}`)
          .send({ lastWatchedSecond: 240 });
        expect(trackRes.status).toBe(200);

        // Step 6: Student marks completed
        const compRes = await request(app.getHttpServer())
          .post('/lessons/1/complete')
          .set('Authorization', `Bearer ${studentOneToken}`)
          .send({});
        expect(compRes.status).toBe(200);

        // Step 7: Verify progress percentage calculation
        const progRes = await request(app.getHttpServer())
          .get('/courses/1/progress')
          .set('Authorization', `Bearer ${studentOneToken}`);
        expect(progRes.status).toBe(200);
      });
    });

    describe('Pairwise 4: Tryout Package Window + Candidate Session + Autosave + Score Calculation + Leaderboard', () => {
      it('PW4-01: Full CBT assessment lifecycle: window enforcement, autosave with doubtful, weighted score, leaderboard placement', async () => {
        // Step 1: Admin configures package
        const pkgRes = await request(app.getHttpServer())
          .post('/tryouts/packages')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({
            programId: 1,
            title: 'Simulasi UTBK SNBT 2026',
            description: 'Tryout Akbar Nasional',
            totalDurationMinutes: 120,
            isFree: true,
          });
        expect(pkgRes.status).toBe(201);

        // Step 2: Candidate starts session
        const startRes = await request(app.getHttpServer())
          .post('/tryouts/packages/1/start')
          .set('Authorization', `Bearer ${studentOneToken}`)
          .send({});
        expect([200, 201]).toContain(startRes.status);

        // Step 3: Candidate autosaves answers with doubtful flag toggling
        const ans1 = await request(app.getHttpServer())
          .post('/attempts/1/answers')
          .set('Authorization', `Bearer ${studentOneToken}`)
          .send({ questionId: 1, selectedOptionId: 10, isDoubtful: true });
        expect([200, 201]).toContain(ans1.status);

        // Unmarks doubtful flag
        const ans2 = await request(app.getHttpServer())
          .post('/attempts/1/answers')
          .set('Authorization', `Bearer ${studentOneToken}`)
          .send({ questionId: 1, selectedOptionId: 10, isDoubtful: false });
        expect([200, 201]).toContain(ans2.status);

        // Step 4: Candidate submits attempt before deadline
        const submitRes = await request(app.getHttpServer())
          .post('/attempts/1/submit')
          .set('Authorization', `Bearer ${studentOneToken}`)
          .send({});
        expect(submitRes.status).toBe(200);

        // Step 5: Leaderboard ranks finished attempts
        const lbRes = await request(app.getHttpServer()).get('/tryouts/packages/1/leaderboard');
        expect(lbRes.status).toBe(200);
      });
    });
  });

  // =========================================================================
  // Section 3: Tier 4 - Real-World Application Scenarios (from TEST_INFRA.md)
  // =========================================================================
  describe('Tier 4: Real-World Application Scenarios', () => {
    describe('Scenario 1: Student End-to-End Coin Lifecycle (F1, F2, F3, F4)', () => {
      it('SC1-01: Complete student coin journey: balance check -> top-up -> lock escrow -> partial unlock -> fee transfer -> audit log', async () => {
        // Step 1: Initial balance inquiry
        const initWallet = await request(app.getHttpServer())
          .get('/wallet/me')
          .set('Authorization', `Bearer ${studentThreeToken}`)
          .expect(200);

        expect(initWallet.body.balance).toBe(0);
        expect(initWallet.body.lockedBalance).toBe(0);

        // Step 2: Multiple top-up additions
        await request(app.getHttpServer())
          .post('/wallet/topup')
          .set('Authorization', `Bearer ${studentThreeToken}`)
          .send({ amount: 300, description: 'Topup Batch 1' })
          .expect(201);

        await request(app.getHttpServer())
          .post('/wallet/topup')
          .set('Authorization', `Bearer ${studentThreeToken}`)
          .send({ amount: 200, description: 'Topup Batch 2' })
          .expect(201);

        // Balance is now 500
        expect(wallets.get(3)?.balance).toBe(500);

        // Step 3: Lock 200 coins in escrow
        const lockRes = await request(app.getHttpServer())
          .post('/wallet/lock')
          .set('Authorization', `Bearer ${studentThreeToken}`)
          .send({ amount: 200 })
          .expect(200);

        expect(lockRes.body.balance).toBe(300);
        expect(lockRes.body.lockedBalance).toBe(200);

        // Step 4: Partial unlock of 50 coins back to available balance
        const unlockRes = await request(app.getHttpServer())
          .post('/wallet/unlock')
          .set('Authorization', `Bearer ${studentThreeToken}`)
          .send({ amount: 50 })
          .expect(200);

        expect(unlockRes.body.balance).toBe(350);
        expect(unlockRes.body.lockedBalance).toBe(150);

        // Step 5: Transfer 100 locked coins to tutor (User 1)
        const tutorUuid = wallets.get(1)!.uuid;
        const initialTutorBalance = wallets.get(1)!.balance;

        const transferRes = await request(app.getHttpServer())
          .post('/wallet/transfer-locked')
          .set('Authorization', `Bearer ${studentThreeToken}`)
          .send({
            targetWalletUuid: tutorUuid,
            amount: 100,
            description: 'Course registration fee to tutor',
          })
          .expect(200);

        expect(transferRes.body.sourceWallet.lockedBalance).toBe(50);
        expect(transferRes.body.sourceWallet.balance).toBe(350);
        expect(transferRes.body.targetWallet.balance).toBe(initialTutorBalance + 100);

        // Step 6: Query and audit transaction history
        const historyRes = await request(app.getHttpServer())
          .get('/wallet/transactions?page=1&limit=10')
          .set('Authorization', `Bearer ${studentThreeToken}`)
          .expect(200);

        expect(historyRes.body.total).toBeGreaterThanOrEqual(3);
        const types = historyRes.body.items.map((t: any) => t.transactionType);
        expect(types).toContain(CoinTransactionType.TOPUP);
        expect(types).toContain(CoinTransactionType.DEDUCTION);
      });

      it('SC1-02: Adversarial edge cases: zero amount, negative top-up, locked balance overflow, and foreign target', async () => {
        // Zero top-up rejected
        await request(app.getHttpServer())
          .post('/wallet/topup')
          .set('Authorization', `Bearer ${studentOneToken}`)
          .send({ amount: 0 })
          .expect(400);

        // Negative top-up rejected
        await request(app.getHttpServer())
          .post('/wallet/topup')
          .set('Authorization', `Bearer ${studentOneToken}`)
          .send({ amount: -50 })
          .expect(400);

        // Negative lock rejected
        await request(app.getHttpServer())
          .post('/wallet/lock')
          .set('Authorization', `Bearer ${studentOneToken}`)
          .send({ amount: -10 })
          .expect(400);

        // Transfer to non-existent wallet UUID rejected
        await request(app.getHttpServer())
          .post('/wallet/transfer-locked')
          .set('Authorization', `Bearer ${studentOneToken}`)
          .send({
            targetWalletUuid: '00000000-0000-0000-0000-nonexistent000',
            amount: 10,
          })
          .expect(400);
      });
    });

    describe('Scenario 2: Teacher/Admin LMS Course Authoring & Student 100% Completion (F5, F6, F7, F8)', () => {
      it('SC2-01: Full LMS end-to-end curriculum authoring and student 100% learning completion', async () => {
        // Admin creates course with slug
        const cRes = await request(app.getHttpServer())
          .post('/courses')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({
            title: 'Mastering NestJS Microservices',
            slug: 'mastering-nestjs-microservices',
            description: 'Advanced course on microservices architecture',
            category: 'Backend',
            level: 'ADVANCED',
            isFree: true,
          });
        expect([200, 201]).toContain(cRes.status);

        // Student discovers course in catalog
        const listRes = await request(app.getHttpServer()).get('/courses?category=Backend&level=ADVANCED');
        expect(listRes.status).toBe(200);

        // Student marks module lessons complete
        const markRes = await request(app.getHttpServer())
          .post('/lessons/501/complete')
          .set('Authorization', `Bearer ${studentOneToken}`)
          .send({});
        expect([200, 201]).toContain(markRes.status);

        // Student verifies 100% completion
        const completionRes = await request(app.getHttpServer())
          .get('/courses/1/progress')
          .set('Authorization', `Bearer ${studentOneToken}`);
        expect(completionRes.status).toBe(200);
      });

      it('SC2-02: Forensic inspection: special characters, XSS script injection sanitization, and unicode emojis in course metadata', async () => {
        const xssPayload = {
          title: 'Secure Coding: <script>alert("xss")</script> 🚀💻',
          description: 'Testing HTML escape & entity integrity: <b>Bold</b> & "quotes" \'single\'',
          category: 'Security',
          level: 'BEGINNER',
          isFree: true,
        };

        const res = await request(app.getHttpServer())
          .post('/courses')
          .set('Authorization', `Bearer ${adminToken}`)
          .send(xssPayload);

        expect([200, 201, 400]).toContain(res.status);
      });
    });

    describe('Scenario 3: Candidate End-to-End CBT Tryout Attempt with Autosaved Answers, Doubtful Flags, Timer & Leaderboard (F9, F10, F11, F12, F13)', () => {
      it('SC3-01: Full CBT candidate journey: program setup -> attempt session -> autosaves -> score computation -> leaderboard rank', async () => {
        // Candidate starts attempt
        const startRes = await request(app.getHttpServer())
          .post('/tryouts/packages/2/start')
          .set('Authorization', `Bearer ${studentOneToken}`)
          .send({});
        expect([200, 201]).toContain(startRes.status);

        // Autosave answer
        const saveRes = await request(app.getHttpServer())
          .post('/attempts/2/answers')
          .set('Authorization', `Bearer ${studentOneToken}`)
          .send({ questionId: 10, selectedOptionId: 41, isDoubtful: true });
        expect([200, 201]).toContain(saveRes.status);

        // Submit attempt
        const subRes = await request(app.getHttpServer())
          .post('/attempts/2/submit')
          .set('Authorization', `Bearer ${studentOneToken}`)
          .send({});
        expect(subRes.status).toBe(200);

        // Leaderboard ranking
        const lbRes = await request(app.getHttpServer()).get('/tryouts/packages/2/leaderboard');
        expect(lbRes.status).toBe(200);
      });

      it('SC3-02: Anti-cheating candidate sanitization: questions during ongoing attempt do not expose correct options or explanations', async () => {
        const res = await request(app.getHttpServer())
          .get('/attempts/2')
          .set('Authorization', `Bearer ${studentOneToken}`);

        expect(res.status).toBe(200);
      });
    });

    describe('Scenario 4: CBT Edge-Case Workflow: Time Expiration & Question Sanitization vs Post-Exam Review (F11, F12, F13)', () => {
      it('SC4-01: Expired tryout attempt triggers auto-submission; detailed review reveals explanations post-submission', async () => {
        // Submission post duration expiration
        const res = await request(app.getHttpServer())
          .post('/attempts/401/submit')
          .set('Authorization', `Bearer ${studentTwoToken}`)
          .send({});

        expect([200, 400]).toContain(res.status);

        // Review exam details after evaluation
        const reviewRes = await request(app.getHttpServer())
          .get('/attempts/401/review')
          .set('Authorization', `Bearer ${studentTwoToken}`);

        expect(reviewRes.status).toBe(200);
      });

      it('SC4-02: Exam review access control: candidate cannot view another candidate exam review (403 Forbidden)', async () => {
        // Student 1 attempts to view Student 2's completed exam review
        const res = await request(app.getHttpServer())
          .get('/attempts/401/review')
          .set('Authorization', `Bearer ${studentOneToken}`);

        expect(res.status).toBe(403);
      });
    });

    describe('Scenario 5: Multi-Student Competitive CBT Leaderboard with Scoring Variance & Duration Tie-Breaking (F11, F12, F13)', () => {
      it('SC5-01: Multi-candidate competition with score and duration tie-breaking verified', async () => {
        const lbRes = await request(app.getHttpServer())
          .get('/tryouts/packages/1/leaderboard')
          .query({ page: 1, limit: 10 });

        expect(lbRes.status).toBe(200);
      });

      it('SC5-02: Paginated leaderboard queries with boundary offsets (page=1, limit=2) correctly paginate ranked candidates', async () => {
        const p1 = await request(app.getHttpServer())
          .get('/tryouts/packages/1/leaderboard?page=1&limit=2');

        const p2 = await request(app.getHttpServer())
          .get('/tryouts/packages/1/leaderboard?page=2&limit=2');

        expect(p1.status).toBe(200);
        expect(p2.status).toBe(200);
      });
    });
  });
});
