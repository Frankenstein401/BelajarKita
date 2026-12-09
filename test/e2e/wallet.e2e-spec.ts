import { describe, it, expect, beforeAll, afterAll, beforeEach, vi } from 'vitest';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { createTestApp } from '../helpers/test-app.helper.js';
import { createTestToken, createAdminToken } from '../helpers/auth.helper.js';
import { CoinTransactionType, MembershipPlanType, Role } from '../../src/generated/prisma/enums.js';

describe('Wallet & Economy E2E Suite (Milestone E2E-M1: Features 1-4)', () => {
  let app: INestApplication;
  let userToken: string;
  let adminToken: string;
  let activeWallet: any = null;

  const mockPrisma: any = {
    $connect: vi.fn(),
    $disconnect: vi.fn(),
    $transaction: vi.fn(async (cbOrArr: any) => {
      if (typeof cbOrArr === 'function') {
        return cbOrArr(mockPrisma);
      }
      return Promise.all(cbOrArr);
    }),
    coinWallet: {
      findUnique: vi.fn(async (args: any) => {
        if (args?.where?.uuid && args.where.uuid !== 'non-existent-uuid') {
          return {
            id: 20,
            uuid: args.where.uuid,
            userId: 2,
            balance: 50,
            lockedBalance: 0,
            createdAt: new Date(),
            updatedAt: new Date(),
          };
        }
        if (activeWallet) {
          if (args?.where?.id && activeWallet.id === args.where.id) return activeWallet;
          if (args?.where?.userId && activeWallet.userId === args.where.userId) return activeWallet;
        }
        return null;
      }),
      findUniqueOrThrow: vi.fn(async (args: any) => {
        let updateResult: any = undefined;
        try {
          updateResult = await mockPrisma.coinWallet.update(args);
        } catch {
          // ignore
        }
        if (updateResult && (updateResult.balance !== undefined || updateResult.lockedBalance !== undefined)) {
          activeWallet = { ...activeWallet, ...updateResult };
          return activeWallet;
        }
        if (activeWallet) {
          return activeWallet;
        }
        return {
          id: args?.where?.id ?? 1,
          uuid: '00000000-0000-0000-0000-000000000001',
          userId: 1,
          balance: 0,
          lockedBalance: 0,
          createdAt: new Date(),
          updatedAt: new Date(),
        };
      }),
      findFirst: vi.fn(),
      findMany: vi.fn(),
      create: vi.fn(async (args: any) => ({
        id: 1,
        uuid: '00000000-0000-0000-0000-000000000001',
        userId: args?.data?.userId ?? 1,
        balance: Number(args?.data?.balance ?? 0),
        lockedBalance: Number(args?.data?.lockedBalance ?? 0),
        createdAt: new Date(),
        updatedAt: new Date(),
        ...args?.data,
      })),
      upsert: vi.fn(async (args: any) => {
        const record = await mockPrisma.coinWallet.findUnique(args);
        if (record) {
          activeWallet = { ...record };
          if (args.update && Object.keys(args.update).length > 0) {
            return await mockPrisma.coinWallet.update({ where: args.where, data: args.update });
          }
          return record;
        }
        const created = await mockPrisma.coinWallet.create({
          data: {
            userId: args?.where?.userId ?? 1,
            balance: 0,
            lockedBalance: 0,
            ...args?.create,
          },
        });
        activeWallet = { ...created };
        return created;
      }),
      update: vi.fn(async (args: any) => {
        if (activeWallet && args?.where?.id === activeWallet.id) {
          if (args.data?.balance?.increment !== undefined) {
            activeWallet.balance += Number(args.data.balance.increment);
          }
          if (args.data?.balance?.decrement !== undefined) {
            activeWallet.balance -= Number(args.data.balance.decrement);
          }
          if (args.data?.lockedBalance?.increment !== undefined) {
            activeWallet.lockedBalance += Number(args.data.lockedBalance.increment);
          }
          if (args.data?.lockedBalance?.decrement !== undefined) {
            activeWallet.lockedBalance -= Number(args.data.lockedBalance.decrement);
          }
          return { ...activeWallet, ...args.data };
        }
        return {
          id: args?.where?.id ?? 1,
          ...args?.data,
        };
      }),
      updateMany: vi.fn(async (args: any) => {
        if (args?.where?.balance?.gte !== undefined) {
          const currentBalance = activeWallet?.balance ?? 0;
          if (currentBalance < Number(args.where.balance.gte)) {
            return { count: 0 };
          }
        }
        if (args?.where?.lockedBalance?.gte !== undefined) {
          const currentLocked = activeWallet?.lockedBalance ?? 0;
          if (currentLocked < Number(args.where.lockedBalance.gte)) {
            return { count: 0 };
          }
        }
        if (activeWallet) {
          if (args?.data?.balance?.decrement !== undefined) {
            activeWallet.balance -= Number(args.data.balance.decrement);
          }
          if (args?.data?.balance?.increment !== undefined) {
            activeWallet.balance += Number(args.data.balance.increment);
          }
          if (args?.data?.lockedBalance?.decrement !== undefined) {
            activeWallet.lockedBalance -= Number(args.data.lockedBalance.decrement);
          }
          if (args?.data?.lockedBalance?.increment !== undefined) {
            activeWallet.lockedBalance += Number(args.data.lockedBalance.increment);
          }
        }
        return { count: 1 };
      }),
      delete: vi.fn(),
      count: vi.fn(),
    },
    coinTransaction: {
      findUnique: vi.fn(),
      findFirst: vi.fn(),
      findMany: vi.fn(),
      create: vi.fn(),
      count: vi.fn(),
    },
    coinPackage: {
      findUnique: vi.fn(),
      findFirst: vi.fn(),
      findMany: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
      count: vi.fn(),
    },
    membershipPlan: {
      findUnique: vi.fn(),
      findFirst: vi.fn(),
      findMany: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
      count: vi.fn(),
    },
  };

  beforeAll(async () => {
    const fixture = await createTestApp({ mockPrisma });
    app = fixture.app;

    userToken = createTestToken({ id: 1, uuid: 'user-uuid-1', username: 'student_one', role: Role.USER });
    adminToken = createAdminToken({ id: 99, uuid: 'admin-uuid-99', username: 'admin_master' });
  });

  afterAll(async () => {
    await app.close();
  });

  beforeEach(() => {
    vi.clearAllMocks();
    activeWallet = null;
  });

  // =========================================================================
  // Feature 1: Wallet Balance & Audit Transactions (Tiers 1 & 2)
  // =========================================================================
  describe('Feature 1: Wallet Balance & Audit Transactions', () => {
    describe('Tier 1: Feature Coverage (Happy Paths)', () => {
      it('F1-T1-01: should return user wallet balance when wallet exists', async () => {
        mockPrisma.coinWallet.findUnique.mockResolvedValueOnce({
          id: 10,
          uuid: 'wallet-uuid-10',
          userId: 1,
          balance: 250,
          lockedBalance: 50,
        });

        const res = await request(app.getHttpServer())
          .get('/wallet/me')
          .set('Authorization', `Bearer ${userToken}`)
          .expect(200);

        expect(res.body).toMatchObject({
          id: 10,
          userId: 1,
          balance: 250,
          lockedBalance: 50,
        });
      });

      it('F1-T1-02: should auto-create wallet if user wallet does not exist yet', async () => {
        mockPrisma.coinWallet.findUnique.mockResolvedValueOnce(null);
        mockPrisma.coinWallet.create.mockResolvedValueOnce({
          id: 11,
          uuid: 'wallet-uuid-11',
          userId: 1,
          balance: 0,
          lockedBalance: 0,
        });

        const res = await request(app.getHttpServer())
          .get('/wallet/me')
          .set('Authorization', `Bearer ${userToken}`)
          .expect(200);

        expect(mockPrisma.coinWallet.create).toHaveBeenCalledWith({
          data: {
            userId: 1,
            balance: 0,
            lockedBalance: 0,
          },
        });
        expect(res.body.balance).toBe(0);
        expect(res.body.lockedBalance).toBe(0);
      });

      it('F1-T1-03: should credit balance and create CoinTransaction with TOPUP type', async () => {
        mockPrisma.coinWallet.findUnique.mockResolvedValueOnce({
          id: 10,
          userId: 1,
          balance: 100,
          lockedBalance: 0,
        });
        mockPrisma.coinWallet.update.mockResolvedValueOnce({
          id: 10,
          userId: 1,
          balance: 200,
          lockedBalance: 0,
        });
        mockPrisma.coinTransaction.create.mockResolvedValueOnce({
          id: 101,
          walletId: 10,
          amount: 100,
          transactionType: CoinTransactionType.TOPUP,
          description: 'Top up saldo koin',
        });

        const res = await request(app.getHttpServer())
          .post('/wallet/topup')
          .set('Authorization', `Bearer ${userToken}`)
          .send({ amount: 100 })
          .expect(201);

        expect(res.body.wallet.balance).toBe(200);
        expect(res.body.transaction.transactionType).toBe(CoinTransactionType.TOPUP);
        expect(mockPrisma.coinTransaction.create).toHaveBeenCalledWith(
          expect.objectContaining({
            data: expect.objectContaining({
              walletId: 10,
              amount: 100,
              transactionType: CoinTransactionType.TOPUP,
            }),
          }),
        );
      });

      it('F1-T1-04: should record optional description on topup', async () => {
        mockPrisma.coinWallet.findUnique.mockResolvedValueOnce({
          id: 10,
          userId: 1,
          balance: 200,
          lockedBalance: 0,
        });
        mockPrisma.coinWallet.update.mockResolvedValueOnce({
          id: 10,
          userId: 1,
          balance: 350,
          lockedBalance: 0,
        });
        mockPrisma.coinTransaction.create.mockResolvedValueOnce({
          id: 102,
          walletId: 10,
          amount: 150,
          transactionType: CoinTransactionType.TOPUP,
          description: 'Promo bundle voucher 150 koin',
        });

        const res = await request(app.getHttpServer())
          .post('/wallet/topup')
          .set('Authorization', `Bearer ${userToken}`)
          .send({ amount: 150, description: 'Promo bundle voucher 150 koin' })
          .expect(201);

        expect(res.body.transaction.description).toBe('Promo bundle voucher 150 koin');
      });

      it('F1-T1-05: should return paginated transaction history for authenticated user', async () => {
        mockPrisma.coinWallet.findUnique.mockResolvedValueOnce({ id: 10, userId: 1 });
        mockPrisma.coinTransaction.findMany.mockResolvedValueOnce([
          { id: 1, walletId: 10, amount: 100, transactionType: CoinTransactionType.TOPUP },
          { id: 2, walletId: 10, amount: 50, transactionType: CoinTransactionType.DEDUCTION },
        ]);
        mockPrisma.coinTransaction.count.mockResolvedValueOnce(2);

        const res = await request(app.getHttpServer())
          .get('/wallet/transactions?page=1&limit=10')
          .set('Authorization', `Bearer ${userToken}`)
          .expect(200);

        expect(res.body.items).toHaveLength(2);
        expect(res.body.total).toBe(2);
        expect(res.body.page).toBe(1);
        expect(res.body.limit).toBe(10);
      });

      it('F1-T1-06: should filter transactions by transactionType', async () => {
        mockPrisma.coinWallet.findUnique.mockResolvedValueOnce({ id: 10, userId: 1 });
        mockPrisma.coinTransaction.findMany.mockResolvedValueOnce([
          { id: 1, walletId: 10, amount: 100, transactionType: CoinTransactionType.TOPUP },
        ]);
        mockPrisma.coinTransaction.count.mockResolvedValueOnce(1);

        const res = await request(app.getHttpServer())
          .get(`/wallet/transactions?type=${CoinTransactionType.TOPUP}`)
          .set('Authorization', `Bearer ${userToken}`)
          .expect(200);

        expect(res.body.items).toHaveLength(1);
        expect(mockPrisma.coinTransaction.findMany).toHaveBeenCalledWith(
          expect.objectContaining({
            where: expect.objectContaining({
              walletId: 10,
              transactionType: CoinTransactionType.TOPUP,
            }),
          }),
        );
      });
    });

    describe('Tier 2: Boundary & Corner Cases', () => {
      it('F1-T2-01: should return 401 when GET /wallet/me has no authorization header', async () => {
        const res = await request(app.getHttpServer())
          .get('/wallet/me')
          .expect(401);

        expect(res.body.message).toMatch(/token/i);
      });

      it('F1-T2-02: should return 401 when token is invalid or malformed', async () => {
        await request(app.getHttpServer())
          .get('/wallet/me')
          .set('Authorization', 'Bearer invalid.jwt.token')
          .expect(401);
      });

      it('F1-T2-03: should return 401 when POST /wallet/topup has no token', async () => {
        await request(app.getHttpServer())
          .post('/wallet/topup')
          .send({ amount: 100 })
          .expect(401);
      });

      it('F1-T2-04: should return 400 when topup amount is negative', async () => {
        await request(app.getHttpServer())
          .post('/wallet/topup')
          .set('Authorization', `Bearer ${userToken}`)
          .send({ amount: -50 })
          .expect(400);
      });

      it('F1-T2-05: should return 400 when topup amount is 0', async () => {
        await request(app.getHttpServer())
          .post('/wallet/topup')
          .set('Authorization', `Bearer ${userToken}`)
          .send({ amount: 0 })
          .expect(400);
      });

      it('F1-T2-06: should return 400 when topup amount is not a valid number', async () => {
        await request(app.getHttpServer())
          .post('/wallet/topup')
          .set('Authorization', `Bearer ${userToken}`)
          .send({ amount: 'not-a-number' })
          .expect(400);
      });

      it('F1-T2-07: should return 400 when body contains non-whitelisted fields', async () => {
        await request(app.getHttpServer())
          .post('/wallet/topup')
          .set('Authorization', `Bearer ${userToken}`)
          .send({ amount: 50, maliciousProperty: 'hacked' })
          .expect(400);
      });

      it('F1-T2-08: should return 400 when transactions query has invalid enum type', async () => {
        await request(app.getHttpServer())
          .get('/wallet/transactions?type=INVALID_TYPE')
          .set('Authorization', `Bearer ${userToken}`)
          .expect(400);
      });
    });
  });

  // =========================================================================
  // Feature 2: Escrow Coin Locking & Unlock (Tiers 1 & 2)
  // =========================================================================
  describe('Feature 2: Escrow Coin Locking & Unlock', () => {
    describe('Tier 1: Feature Coverage (Happy Paths)', () => {
      it('F2-T1-01: should lock coins by decrementing balance and incrementing lockedBalance', async () => {
        mockPrisma.coinWallet.findUnique.mockResolvedValueOnce({
          id: 10,
          userId: 1,
          balance: 300,
          lockedBalance: 0,
        });
        mockPrisma.coinWallet.update.mockResolvedValueOnce({
          id: 10,
          userId: 1,
          balance: 200,
          lockedBalance: 100,
        });

        const res = await request(app.getHttpServer())
          .post('/wallet/lock')
          .set('Authorization', `Bearer ${userToken}`)
          .send({ amount: 100 })
          .expect(200);

        expect(res.body.balance).toBe(200);
        expect(res.body.lockedBalance).toBe(100);
      });

      it('F2-T1-02: should allow locking exact available balance', async () => {
        mockPrisma.coinWallet.findUnique.mockResolvedValueOnce({
          id: 10,
          userId: 1,
          balance: 50,
          lockedBalance: 20,
        });
        mockPrisma.coinWallet.update.mockResolvedValueOnce({
          id: 10,
          userId: 1,
          balance: 0,
          lockedBalance: 70,
        });

        const res = await request(app.getHttpServer())
          .post('/wallet/lock')
          .set('Authorization', `Bearer ${userToken}`)
          .send({ amount: 50 })
          .expect(200);

        expect(res.body.balance).toBe(0);
        expect(res.body.lockedBalance).toBe(70);
      });

      it('F2-T1-03: should unlock coins by decrementing lockedBalance and incrementing balance', async () => {
        mockPrisma.coinWallet.findUnique.mockResolvedValueOnce({
          id: 10,
          userId: 1,
          balance: 100,
          lockedBalance: 150,
        });
        mockPrisma.coinWallet.update.mockResolvedValueOnce({
          id: 10,
          userId: 1,
          balance: 150,
          lockedBalance: 100,
        });

        const res = await request(app.getHttpServer())
          .post('/wallet/unlock')
          .set('Authorization', `Bearer ${userToken}`)
          .send({ amount: 50 })
          .expect(200);

        expect(res.body.balance).toBe(150);
        expect(res.body.lockedBalance).toBe(100);
      });

      it('F2-T1-04: should allow unlocking exact full locked balance', async () => {
        mockPrisma.coinWallet.findUnique.mockResolvedValueOnce({
          id: 10,
          userId: 1,
          balance: 50,
          lockedBalance: 80,
        });
        mockPrisma.coinWallet.update.mockResolvedValueOnce({
          id: 10,
          userId: 1,
          balance: 130,
          lockedBalance: 0,
        });

        const res = await request(app.getHttpServer())
          .post('/wallet/unlock')
          .set('Authorization', `Bearer ${userToken}`)
          .send({ amount: 80 })
          .expect(200);

        expect(res.body.balance).toBe(130);
        expect(res.body.lockedBalance).toBe(0);
      });

      it('F2-T1-05: should allow locking multiple times sequentially', async () => {
        mockPrisma.coinWallet.findUnique.mockResolvedValueOnce({
          id: 10,
          userId: 1,
          balance: 200,
          lockedBalance: 50,
        });
        mockPrisma.coinWallet.update.mockResolvedValueOnce({
          id: 10,
          userId: 1,
          balance: 150,
          lockedBalance: 100,
        });

        const res = await request(app.getHttpServer())
          .post('/wallet/lock')
          .set('Authorization', `Bearer ${userToken}`)
          .send({ amount: 50 })
          .expect(200);

        expect(res.body.balance).toBe(150);
        expect(res.body.lockedBalance).toBe(100);
      });
    });

    describe('Tier 2: Boundary & Corner Cases', () => {
      it('F2-T2-01: should return 401 when POST /wallet/lock is unauthenticated', async () => {
        await request(app.getHttpServer())
          .post('/wallet/lock')
          .send({ amount: 50 })
          .expect(401);
      });

      it('F2-T2-02: should return 400 when lock amount exceeds available balance', async () => {
        mockPrisma.coinWallet.findUnique.mockResolvedValueOnce({
          id: 10,
          userId: 1,
          balance: 30,
          lockedBalance: 0,
        });

        const res = await request(app.getHttpServer())
          .post('/wallet/lock')
          .set('Authorization', `Bearer ${userToken}`)
          .send({ amount: 100 })
          .expect(400);

        expect(res.body.message).toMatch(/tidak mencukupi/i);
      });

      it('F2-T2-03: should return 400 when lock amount is negative', async () => {
        await request(app.getHttpServer())
          .post('/wallet/lock')
          .set('Authorization', `Bearer ${userToken}`)
          .send({ amount: -10 })
          .expect(400);
      });

      it('F2-T2-04: should return 400 when lock amount is 0', async () => {
        await request(app.getHttpServer())
          .post('/wallet/lock')
          .set('Authorization', `Bearer ${userToken}`)
          .send({ amount: 0 })
          .expect(400);
      });

      it('F2-T2-05: should return 401 when POST /wallet/unlock is unauthenticated', async () => {
        await request(app.getHttpServer())
          .post('/wallet/unlock')
          .send({ amount: 50 })
          .expect(401);
      });

      it('F2-T2-06: should return 400 when unlock amount exceeds lockedBalance', async () => {
        mockPrisma.coinWallet.findUnique.mockResolvedValueOnce({
          id: 10,
          userId: 1,
          balance: 100,
          lockedBalance: 20,
        });

        const res = await request(app.getHttpServer())
          .post('/wallet/unlock')
          .set('Authorization', `Bearer ${userToken}`)
          .send({ amount: 50 })
          .expect(400);

        expect(res.body.message).toMatch(/tidak mencukupi/i);
      });

      it('F2-T2-07: should return 400 when unlock amount is negative or zero', async () => {
        await request(app.getHttpServer())
          .post('/wallet/unlock')
          .set('Authorization', `Bearer ${userToken}`)
          .send({ amount: -5 })
          .expect(400);

        await request(app.getHttpServer())
          .post('/wallet/unlock')
          .set('Authorization', `Bearer ${userToken}`)
          .send({ amount: 0 })
          .expect(400);
      });

      it('F2-T2-08: should return 400 when lock body has forbidden properties', async () => {
        await request(app.getHttpServer())
          .post('/wallet/lock')
          .set('Authorization', `Bearer ${userToken}`)
          .send({ amount: 10, hackProp: 'attack' })
          .expect(400);
      });
    });
  });

  // =========================================================================
  // Feature 3: Transfer of Locked Coins (Tiers 1 & 2)
  // =========================================================================
  describe('Feature 3: Transfer of Locked Coins', () => {
    describe('Tier 1: Feature Coverage (Happy Paths)', () => {
      it('F3-T1-01: should transfer locked coins from source to target wallet', async () => {
        mockPrisma.coinWallet.findUnique
          .mockResolvedValueOnce({
            id: 10,
            uuid: 'wallet-source-uuid',
            userId: 1,
            balance: 100,
            lockedBalance: 80,
          })
          .mockResolvedValueOnce({
            id: 20,
            uuid: 'wallet-target-uuid',
            userId: 2,
            balance: 50,
            lockedBalance: 0,
          });

        mockPrisma.coinWallet.update
          .mockResolvedValueOnce({ id: 10, lockedBalance: 30 })
          .mockResolvedValueOnce({ id: 20, balance: 100 });

        mockPrisma.coinTransaction.create
          .mockResolvedValueOnce({ id: 1, walletId: 10, amount: 50, transactionType: CoinTransactionType.DEDUCTION })
          .mockResolvedValueOnce({ id: 2, walletId: 20, amount: 50, transactionType: CoinTransactionType.TOPUP });

        const res = await request(app.getHttpServer())
          .post('/wallet/transfer-locked')
          .set('Authorization', `Bearer ${userToken}`)
          .send({
            targetWalletUuid: 'wallet-target-uuid',
            amount: 50,
            description: 'Reward prize transfer',
          })
          .expect(200);

        expect(res.body.sourceWallet.lockedBalance).toBe(30);
        expect(res.body.targetWallet.balance).toBe(100);
        expect(res.body.transaction.transactionType).toBe(CoinTransactionType.TOPUP);
      });

      it('F3-T1-02: should create dual audit transactions for sender and receiver', async () => {
        mockPrisma.coinWallet.findUnique
          .mockResolvedValueOnce({ id: 10, userId: 1, lockedBalance: 100 })
          .mockResolvedValueOnce({ id: 20, uuid: 'wallet-target-uuid', userId: 2, balance: 0 });

        mockPrisma.coinWallet.update
          .mockResolvedValueOnce({ id: 10, lockedBalance: 0 })
          .mockResolvedValueOnce({ id: 20, balance: 100 });

        mockPrisma.coinTransaction.create
          .mockResolvedValueOnce({ id: 1, walletId: 10, amount: 100, transactionType: CoinTransactionType.DEDUCTION })
          .mockResolvedValueOnce({ id: 2, walletId: 20, amount: 100, transactionType: CoinTransactionType.TOPUP });

        await request(app.getHttpServer())
          .post('/wallet/transfer-locked')
          .set('Authorization', `Bearer ${userToken}`)
          .send({
            targetWalletUuid: 'wallet-target-uuid',
            amount: 100,
          })
          .expect(200);

        expect(mockPrisma.coinTransaction.create).toHaveBeenCalledTimes(2);
        expect(mockPrisma.coinTransaction.create).toHaveBeenNthCalledWith(
          1,
          expect.objectContaining({
            data: expect.objectContaining({
              walletId: 10,
              amount: 100,
              transactionType: CoinTransactionType.DEDUCTION,
            }),
          }),
        );
        expect(mockPrisma.coinTransaction.create).toHaveBeenNthCalledWith(
          2,
          expect.objectContaining({
            data: expect.objectContaining({
              walletId: 20,
              amount: 100,
              transactionType: CoinTransactionType.TOPUP,
            }),
          }),
        );
      });

      it('F3-T1-03: should transfer exact total locked balance', async () => {
        mockPrisma.coinWallet.findUnique
          .mockResolvedValueOnce({ id: 10, userId: 1, lockedBalance: 45 })
          .mockResolvedValueOnce({ id: 20, uuid: 'target-uuid', userId: 2, balance: 10 });

        mockPrisma.coinWallet.update
          .mockResolvedValueOnce({ id: 10, lockedBalance: 0 })
          .mockResolvedValueOnce({ id: 20, balance: 55 });

        mockPrisma.coinTransaction.create
          .mockResolvedValueOnce({ id: 1 })
          .mockResolvedValueOnce({ id: 2, amount: 45 });

        const res = await request(app.getHttpServer())
          .post('/wallet/transfer-locked')
          .set('Authorization', `Bearer ${userToken}`)
          .send({
            targetWalletUuid: 'target-uuid',
            amount: 45,
          })
          .expect(200);

        expect(res.body.sourceWallet.lockedBalance).toBe(0);
      });

      it('F3-T1-04: should preserve custom description in audit transaction', async () => {
        mockPrisma.coinWallet.findUnique
          .mockResolvedValueOnce({ id: 10, userId: 1, lockedBalance: 75 })
          .mockResolvedValueOnce({ id: 20, uuid: 'target-uuid', userId: 2, balance: 25 });

        mockPrisma.coinWallet.update
          .mockResolvedValueOnce({ id: 10, lockedBalance: 50 })
          .mockResolvedValueOnce({ id: 20, balance: 50 });

        mockPrisma.coinTransaction.create
          .mockResolvedValueOnce({ id: 1, description: 'Pembayaran bounty juara 1 tryout' })
          .mockResolvedValueOnce({ id: 2, description: 'Pembayaran bounty juara 1 tryout' });

        await request(app.getHttpServer())
          .post('/wallet/transfer-locked')
          .set('Authorization', `Bearer ${userToken}`)
          .send({
            targetWalletUuid: 'target-uuid',
            amount: 25,
            description: 'Pembayaran bounty juara 1 tryout',
          })
          .expect(200);

        expect(mockPrisma.coinTransaction.create).toHaveBeenCalledWith(
          expect.objectContaining({
            data: expect.objectContaining({
              description: 'Pembayaran bounty juara 1 tryout',
            }),
          }),
        );
      });

      it('F3-T1-05: should use default audit description if not provided', async () => {
        mockPrisma.coinWallet.findUnique
          .mockResolvedValueOnce({ id: 10, userId: 1, lockedBalance: 60 })
          .mockResolvedValueOnce({ id: 20, uuid: 'target-uuid', userId: 2, balance: 10 });

        mockPrisma.coinWallet.update
          .mockResolvedValueOnce({ id: 10, lockedBalance: 30 })
          .mockResolvedValueOnce({ id: 20, balance: 40 });

        mockPrisma.coinTransaction.create
          .mockResolvedValueOnce({ id: 1 })
          .mockResolvedValueOnce({ id: 2 });

        await request(app.getHttpServer())
          .post('/wallet/transfer-locked')
          .set('Authorization', `Bearer ${userToken}`)
          .send({
            targetWalletUuid: 'target-uuid',
            amount: 30,
          })
          .expect(200);

        expect(mockPrisma.coinTransaction.create).toHaveBeenCalledWith(
          expect.objectContaining({
            data: expect.objectContaining({
              description: expect.stringContaining('transfer koin terkunci'),
            }),
          }),
        );
      });
    });

    describe('Tier 2: Boundary & Corner Cases', () => {
      it('F3-T2-01: should return 401 when transfer-locked is unauthenticated', async () => {
        await request(app.getHttpServer())
          .post('/wallet/transfer-locked')
          .send({ targetWalletUuid: 'some-uuid', amount: 50 })
          .expect(401);
      });

      it('F3-T2-02: should return 400 when amount exceeds lockedBalance', async () => {
        mockPrisma.coinWallet.findUnique.mockResolvedValueOnce({
          id: 10,
          userId: 1,
          balance: 200,
          lockedBalance: 30,
        });

        const res = await request(app.getHttpServer())
          .post('/wallet/transfer-locked')
          .set('Authorization', `Bearer ${userToken}`)
          .send({
            targetWalletUuid: 'target-uuid',
            amount: 50,
          })
          .expect(400);

        expect(res.body.message).toMatch(/saldo terkunci tidak mencukupi/i);
      });

      it('F3-T2-03: should return 400 when target wallet UUID does not exist', async () => {
        mockPrisma.coinWallet.findUnique
          .mockResolvedValueOnce({ id: 10, userId: 1, lockedBalance: 100 })
          .mockResolvedValueOnce(null);

        const res = await request(app.getHttpServer())
          .post('/wallet/transfer-locked')
          .set('Authorization', `Bearer ${userToken}`)
          .send({
            targetWalletUuid: 'non-existent-uuid',
            amount: 20,
          })
          .expect(400);

        expect(res.body.message).toMatch(/dompet tujuan tidak valid/i);
      });

      it('F3-T2-04: should return 400 when transferring to self (same wallet ID or same userId)', async () => {
        mockPrisma.coinWallet.findUnique
          .mockResolvedValueOnce({ id: 10, userId: 1, lockedBalance: 100 })
          .mockResolvedValueOnce({ id: 10, userId: 1, balance: 100 });

        const res = await request(app.getHttpServer())
          .post('/wallet/transfer-locked')
          .set('Authorization', `Bearer ${userToken}`)
          .send({
            targetWalletUuid: 'my-own-wallet-uuid',
            amount: 20,
          })
          .expect(400);

        expect(res.body.message).toMatch(/tidak dapat mentransfer ke dompet sendiri/i);
      });

      it('F3-T2-05: should return 400 when transfer amount is negative or zero', async () => {
        await request(app.getHttpServer())
          .post('/wallet/transfer-locked')
          .set('Authorization', `Bearer ${userToken}`)
          .send({ targetWalletUuid: 'valid-target-uuid', amount: -20 })
          .expect(400);

        await request(app.getHttpServer())
          .post('/wallet/transfer-locked')
          .set('Authorization', `Bearer ${userToken}`)
          .send({ targetWalletUuid: 'valid-target-uuid', amount: 0 })
          .expect(400);
      });

      it('F3-T2-06: should return 400 when targetWalletUuid is missing or empty', async () => {
        await request(app.getHttpServer())
          .post('/wallet/transfer-locked')
          .set('Authorization', `Bearer ${userToken}`)
          .send({ amount: 50 })
          .expect(400);

        await request(app.getHttpServer())
          .post('/wallet/transfer-locked')
          .set('Authorization', `Bearer ${userToken}`)
          .send({ targetWalletUuid: '', amount: 50 })
          .expect(400);
      });

      it('F3-T2-07: should return 400 when payload contains non-whitelisted fields', async () => {
        await request(app.getHttpServer())
          .post('/wallet/transfer-locked')
          .set('Authorization', `Bearer ${userToken}`)
          .send({ targetWalletUuid: 'valid-target-uuid', amount: 50, bypassEscrow: true })
          .expect(400);
      });
    });
  });

  // =========================================================================
  // Feature 4: CoinPackage & MembershipPlan Catalogs (Tiers 1 & 2)
  // =========================================================================
  describe('Feature 4: CoinPackage & MembershipPlan Catalogs', () => {
    describe('Tier 1: Feature Coverage (Happy Paths)', () => {
      it('F4-T1-01: should return public active coin packages via GET /coin-packages', async () => {
        mockPrisma.coinPackage.findMany.mockResolvedValueOnce([
          { id: 1, packageName: 'Starter Pack', coinAmount: 100, priceIdr: 25000, isActive: true },
          { id: 2, packageName: 'Pro Pack', coinAmount: 500, priceIdr: 100000, isActive: true },
        ]);

        const res = await request(app.getHttpServer())
          .get('/coin-packages')
          .expect(200);

        expect(res.body).toHaveLength(2);
        expect(res.body[0].packageName).toBe('Starter Pack');
        expect(mockPrisma.coinPackage.findMany).toHaveBeenCalledWith(
          expect.objectContaining({
            where: expect.objectContaining({ isActive: true, deletedAt: null }),
          }),
        );
      });

      it('F4-T1-02: should return single coin package details by ID via GET /coin-packages/:id', async () => {
        mockPrisma.coinPackage.findFirst.mockResolvedValueOnce({
          id: 1,
          packageName: 'Starter Pack',
          coinAmount: 100,
          priceIdr: 25000,
          isActive: true,
          deletedAt: null,
        });

        const res = await request(app.getHttpServer())
          .get('/coin-packages/1')
          .expect(200);

        expect(res.body.id).toBe(1);
        expect(res.body.coinAmount).toBe(100);
      });

      it('F4-T1-03: should allow Admin to create new coin package via POST /coin-packages', async () => {
        mockPrisma.coinPackage.create.mockResolvedValueOnce({
          id: 3,
          packageName: 'Champion Pack',
          coinAmount: 1000,
          priceIdr: 180000,
          isActive: true,
        });

        const res = await request(app.getHttpServer())
          .post('/coin-packages')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({
            packageName: 'Champion Pack',
            coinAmount: 1000,
            priceIdr: 180000,
          })
          .expect(201);

        expect(res.body.id).toBe(3);
        expect(res.body.packageName).toBe('Champion Pack');
      });

      it('F4-T1-04: should allow Admin to update coin package via PATCH /coin-packages/:id', async () => {
        mockPrisma.coinPackage.findFirst.mockResolvedValueOnce({
          id: 1,
          packageName: 'Starter Pack',
          coinAmount: 100,
          priceIdr: 25000,
          deletedAt: null,
        });
        mockPrisma.coinPackage.update.mockResolvedValueOnce({
          id: 1,
          packageName: 'Starter Pack V2',
          coinAmount: 120,
          priceIdr: 25000,
        });

        const res = await request(app.getHttpServer())
          .patch('/coin-packages/1')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({
            packageName: 'Starter Pack V2',
            coinAmount: 120,
          })
          .expect(200);

        expect(res.body.packageName).toBe('Starter Pack V2');
        expect(res.body.coinAmount).toBe(120);
      });

      it('F4-T1-05: should allow Admin to soft-delete coin package via DELETE /coin-packages/:id', async () => {
        mockPrisma.coinPackage.findFirst.mockResolvedValueOnce({
          id: 1,
          packageName: 'Starter Pack',
          deletedAt: null,
        });
        mockPrisma.coinPackage.update.mockResolvedValueOnce({
          id: 1,
          deletedAt: new Date(),
        });

        const res = await request(app.getHttpServer())
          .delete('/coin-packages/1')
          .set('Authorization', `Bearer ${adminToken}`)
          .expect(200);

        expect(res.body.deletedAt).toBeDefined();
      });

      it('F4-T1-06: should allow Admin to fetch admin packages list with pagination via GET /coin-packages/admin', async () => {
        mockPrisma.coinPackage.findMany.mockResolvedValueOnce([
          { id: 1, packageName: 'Starter Pack' },
          { id: 2, packageName: 'Pro Pack' },
        ]);
        mockPrisma.coinPackage.count.mockResolvedValueOnce(2);

        const res = await request(app.getHttpServer())
          .get('/coin-packages/admin?page=1&limit=10')
          .set('Authorization', `Bearer ${adminToken}`)
          .expect(200);

        expect(res.body.items).toHaveLength(2);
        expect(res.body.total).toBe(2);
      });

      it('F4-T1-07: should return public active membership plans via GET /memberships', async () => {
        mockPrisma.membershipPlan.findMany.mockResolvedValueOnce([
          {
            id: 1,
            planName: 'Individual 30 Hari',
            planType: MembershipPlanType.INDIVIDUAL,
            maxMembers: 1,
            durationDays: 30,
            priceIdr: 50000,
            isActive: true,
          },
        ]);

        const res = await request(app.getHttpServer())
          .get('/memberships')
          .expect(200);

        expect(res.body).toHaveLength(1);
        expect(res.body[0].planName).toBe('Individual 30 Hari');
      });

      it('F4-T1-08: should return single membership plan by ID via GET /memberships/:id', async () => {
        mockPrisma.membershipPlan.findFirst.mockResolvedValueOnce({
          id: 1,
          planName: 'Individual 30 Hari',
          planType: MembershipPlanType.INDIVIDUAL,
          priceIdr: 50000,
          deletedAt: null,
        });

        const res = await request(app.getHttpServer())
          .get('/memberships/1')
          .expect(200);

        expect(res.body.id).toBe(1);
        expect(res.body.planName).toBe('Individual 30 Hari');
      });

      it('F4-T1-09: should allow Admin to create new membership plan via POST /memberships', async () => {
        mockPrisma.membershipPlan.create.mockResolvedValueOnce({
          id: 2,
          planName: 'Study Group 90 Hari',
          planType: MembershipPlanType.GROUP,
          maxMembers: 5,
          durationDays: 90,
          priceIdr: 200000,
          bonusCoinPerMember: 50,
          isActive: true,
        });

        const res = await request(app.getHttpServer())
          .post('/memberships')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({
            planName: 'Study Group 90 Hari',
            planType: MembershipPlanType.GROUP,
            maxMembers: 5,
            durationDays: 90,
            priceIdr: 200000,
            bonusCoinPerMember: 50,
          })
          .expect(201);

        expect(res.body.id).toBe(2);
        expect(res.body.planType).toBe(MembershipPlanType.GROUP);
      });

      it('F4-T1-10: should allow Admin to update membership plan via PATCH /memberships/:id', async () => {
        mockPrisma.membershipPlan.findFirst.mockResolvedValueOnce({
          id: 1,
          planName: 'Individual 30 Hari',
          deletedAt: null,
        });
        mockPrisma.membershipPlan.update.mockResolvedValueOnce({
          id: 1,
          planName: 'Individual 45 Hari Promo',
          durationDays: 45,
        });

        const res = await request(app.getHttpServer())
          .patch('/memberships/1')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({
            planName: 'Individual 45 Hari Promo',
            durationDays: 45,
          })
          .expect(200);

        expect(res.body.durationDays).toBe(45);
      });

      it('F4-T1-11: should allow Admin to soft-delete membership plan via DELETE /memberships/:id', async () => {
        mockPrisma.membershipPlan.findFirst.mockResolvedValueOnce({
          id: 1,
          planName: 'Individual 30 Hari',
          deletedAt: null,
        });
        mockPrisma.membershipPlan.update.mockResolvedValueOnce({
          id: 1,
          deletedAt: new Date(),
        });

        const res = await request(app.getHttpServer())
          .delete('/memberships/1')
          .set('Authorization', `Bearer ${adminToken}`)
          .expect(200);

        expect(res.body.deletedAt).toBeDefined();
      });

      it('F4-T1-12: should allow Admin to fetch admin memberships list with pagination via GET /memberships/admin', async () => {
        mockPrisma.membershipPlan.findMany.mockResolvedValueOnce([
          { id: 1, planName: 'Individual 30 Hari' },
        ]);
        mockPrisma.membershipPlan.count.mockResolvedValueOnce(1);

        const res = await request(app.getHttpServer())
          .get('/memberships/admin?page=1&limit=10')
          .set('Authorization', `Bearer ${adminToken}`)
          .expect(200);

        expect(res.body.items).toHaveLength(1);
        expect(res.body.total).toBe(1);
      });
    });

    describe('Tier 2: Boundary & Corner Cases', () => {
      it('F4-T2-01: should return 403 Forbidden when regular user tries to create coin package', async () => {
        await request(app.getHttpServer())
          .post('/coin-packages')
          .set('Authorization', `Bearer ${userToken}`)
          .send({
            packageName: 'Unauthorized Pack',
            coinAmount: 100,
            priceIdr: 25000,
          })
          .expect(403);
      });

      it('F4-T2-02: should return 401 Unauthorized when POST /coin-packages lacks token', async () => {
        await request(app.getHttpServer())
          .post('/coin-packages')
          .send({
            packageName: 'Anonymous Pack',
            coinAmount: 100,
            priceIdr: 25000,
          })
          .expect(401);
      });

      it('F4-T2-03: should return 400 Bad Request when coinAmount or priceIdr is negative', async () => {
        await request(app.getHttpServer())
          .post('/coin-packages')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({
            packageName: 'Negative Pack',
            coinAmount: -100,
            priceIdr: 25000,
          })
          .expect(400);

        await request(app.getHttpServer())
          .post('/coin-packages')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({
            packageName: 'Negative Price Pack',
            coinAmount: 100,
            priceIdr: -25000,
          })
          .expect(400);
      });

      it('F4-T2-04: should return 404 Not Found when coin package does not exist', async () => {
        mockPrisma.coinPackage.findFirst.mockResolvedValueOnce(null);

        await request(app.getHttpServer())
          .get('/coin-packages/999')
          .expect(404);
      });

      it('F4-T2-05: should return 403 Forbidden when regular user tries to update coin package', async () => {
        await request(app.getHttpServer())
          .patch('/coin-packages/1')
          .set('Authorization', `Bearer ${userToken}`)
          .send({ packageName: 'Hacked' })
          .expect(403);
      });

      it('F4-T2-06: should return 403 Forbidden when regular user tries to delete coin package', async () => {
        await request(app.getHttpServer())
          .delete('/coin-packages/1')
          .set('Authorization', `Bearer ${userToken}`)
          .expect(403);
      });

      it('F4-T2-07: should return 403 Forbidden when regular user tries to create membership plan', async () => {
        await request(app.getHttpServer())
          .post('/memberships')
          .set('Authorization', `Bearer ${userToken}`)
          .send({
            planName: 'User Created Plan',
            priceIdr: 50000,
          })
          .expect(403);
      });

      it('F4-T2-08: should return 401 Unauthorized when POST /memberships lacks token', async () => {
        await request(app.getHttpServer())
          .post('/memberships')
          .send({
            planName: 'No Auth Plan',
            priceIdr: 50000,
          })
          .expect(401);
      });

      it('F4-T2-09: should return 400 Bad Request when membership durationDays or priceIdr is invalid', async () => {
        await request(app.getHttpServer())
          .post('/memberships')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({
            planName: 'Zero Days Plan',
            durationDays: 0,
            priceIdr: 50000,
          })
          .expect(400);

        await request(app.getHttpServer())
          .post('/memberships')
          .set('Authorization', `Bearer ${adminToken}`)
          .send({
            planName: 'Negative Price Plan',
            priceIdr: -1000,
          })
          .expect(400);
      });

      it('F4-T2-10: should return 404 Not Found when membership plan does not exist', async () => {
        mockPrisma.membershipPlan.findFirst.mockResolvedValueOnce(null);

        await request(app.getHttpServer())
          .get('/memberships/999')
          .expect(404);
      });

      it('F4-T2-11: should return 403 Forbidden when regular user tries to update membership plan', async () => {
        await request(app.getHttpServer())
          .patch('/memberships/1')
          .set('Authorization', `Bearer ${userToken}`)
          .send({ planName: 'Unauthorized' })
          .expect(403);
      });

      it('F4-T2-12: should return 403 Forbidden when regular user tries to delete membership plan', async () => {
        await request(app.getHttpServer())
          .delete('/memberships/1')
          .set('Authorization', `Bearer ${userToken}`)
          .expect(403);
      });
    });
  });
});
