import { Test, TestingModule } from '@nestjs/testing';
import { BadRequestException } from '@nestjs/common';
import { WalletService } from './wallet.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { CoinTransactionType } from '../generated/prisma/enums.js';
import { describe, it, expect, beforeEach, vi } from 'vitest';

describe('WalletService', () => {
  let service: WalletService;
  let prisma: {
    coinWallet: {
      findUnique: any;
      findUniqueOrThrow: any;
      upsert: any;
      create: any;
      update: any;
      updateMany: any;
    };
    coinTransaction: {
      create: any;
      findMany: any;
      count: any;
    };
    $transaction: any;
  };

  beforeEach(async () => {
    prisma = {
      coinWallet: {
        findUnique: vi.fn(),
        findUniqueOrThrow: vi.fn(),
        upsert: vi.fn(),
        create: vi.fn(),
        update: vi.fn(),
        updateMany: vi.fn(),
      },
      coinTransaction: {
        create: vi.fn(),
        findMany: vi.fn(),
        count: vi.fn(),
      },
      $transaction: vi.fn().mockImplementation((cb: (tx: any) => any) => cb(prisma)),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        WalletService,
        {
          provide: PrismaService,
          useValue: prisma,
        },
      ],
    }).compile();

    service = module.get<WalletService>(WalletService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('getWallet', () => {
    it('should upsert and return wallet for user', async () => {
      const mockWallet = { id: 1, userId: 1, balance: 100, lockedBalance: 20 };
      prisma.coinWallet.upsert.mockResolvedValue(mockWallet);

      const result = await service.getWallet(1);
      expect(result).toEqual(mockWallet);
      expect(prisma.coinWallet.upsert).toHaveBeenCalledWith({
        where: { userId: 1 },
        update: {},
        create: {
          userId: 1,
          balance: 0,
          lockedBalance: 0,
        },
      });
    });
  });

  describe('creditBalance', () => {
    it('should increment balance and create a CoinTransaction', async () => {
      const wallet = { id: 1, userId: 1, balance: 50, lockedBalance: 0 };
      const updatedWallet = { id: 1, userId: 1, balance: 150, lockedBalance: 0 };
      const createdTx = { id: 1, walletId: 1, amount: 100, transactionType: CoinTransactionType.TOPUP };

      prisma.coinWallet.upsert.mockResolvedValue(wallet);
      prisma.coinWallet.update.mockResolvedValue(updatedWallet);
      prisma.coinTransaction.create.mockResolvedValue(createdTx);

      const result = await service.creditBalance(1, 100, CoinTransactionType.TOPUP, 'Top up bonus');
      expect(prisma.coinWallet.update).toHaveBeenCalledWith({
        where: { id: 1 },
        data: { balance: { increment: 100 } },
      });
      expect(prisma.coinTransaction.create).toHaveBeenCalledWith({
        data: {
          walletId: 1,
          amount: 100,
          transactionType: CoinTransactionType.TOPUP,
          description: 'Top up bonus',
        },
      });
      expect(result).toEqual({ wallet: updatedWallet, transaction: createdTx });
    });

    it('should throw BadRequestException if amount <= 0', async () => {
      await expect(service.creditBalance(1, 0, CoinTransactionType.TOPUP)).rejects.toThrow(
        BadRequestException,
      );
    });
  });

  describe('debitBalance', () => {
    it('should decrement balance atomically and create CoinTransaction when sufficient', async () => {
      const wallet = { id: 1, userId: 1, balance: 100, lockedBalance: 0 };
      const updatedWallet = { id: 1, userId: 1, balance: 60, lockedBalance: 0 };
      const createdTx = { id: 1, walletId: 1, amount: 40, transactionType: CoinTransactionType.TRYOUT_FEE };

      prisma.coinWallet.upsert.mockResolvedValue(wallet);
      prisma.coinWallet.updateMany.mockResolvedValue({ count: 1 });
      prisma.coinWallet.findUniqueOrThrow.mockResolvedValue(updatedWallet);
      prisma.coinTransaction.create.mockResolvedValue(createdTx);

      const result = await service.debitBalance(1, 40, CoinTransactionType.TRYOUT_FEE, 'Biaya Tryout');
      expect(prisma.coinWallet.updateMany).toHaveBeenCalledWith({
        where: { id: 1, balance: { gte: 40 } },
        data: { balance: { decrement: 40 } },
      });
      expect(prisma.coinWallet.findUniqueOrThrow).toHaveBeenCalledWith({
        where: { id: 1 },
      });
      expect(result).toEqual({ wallet: updatedWallet, transaction: createdTx });
    });

    it('should throw BadRequestException if balance is insufficient (updateMany count === 0)', async () => {
      const wallet = { id: 1, userId: 1, balance: 30, lockedBalance: 0 };
      prisma.coinWallet.upsert.mockResolvedValue(wallet);
      prisma.coinWallet.updateMany.mockResolvedValue({ count: 0 });

      await expect(
        service.debitBalance(1, 50, CoinTransactionType.TRYOUT_FEE),
      ).rejects.toThrow('Saldo tidak mencukupi');
    });

    it('should throw BadRequestException if amount <= 0', async () => {
      await expect(service.debitBalance(1, -5, CoinTransactionType.TRYOUT_FEE)).rejects.toThrow(
        BadRequestException,
      );
    });
  });

  describe('lockCoin', () => {
    it('should atomically lock coins when balance is sufficient', async () => {
      const wallet = { id: 1, userId: 1, balance: 100, lockedBalance: 0 };
      const updatedWallet = { id: 1, userId: 1, balance: 60, lockedBalance: 40 };

      prisma.coinWallet.upsert.mockResolvedValue(wallet);
      prisma.coinWallet.updateMany.mockResolvedValue({ count: 1 });
      prisma.coinWallet.findUniqueOrThrow.mockResolvedValue(updatedWallet);

      const result = await service.lockCoin(1, 40);
      expect(prisma.coinWallet.updateMany).toHaveBeenCalledWith({
        where: {
          id: 1,
          balance: { gte: 40 },
          lockedBalance: { lte: 2_147_483_647 - 40 },
        },
        data: {
          balance: { decrement: 40 },
          lockedBalance: { increment: 40 },
        },
      });
      expect(prisma.coinWallet.findUniqueOrThrow).toHaveBeenCalledWith({
        where: { id: 1 },
      });
      expect(result).toEqual(updatedWallet);
    });

    it('should throw BadRequestException if balance < amount (updateMany count === 0)', async () => {
      const wallet = { id: 1, userId: 1, balance: 30, lockedBalance: 0 };
      prisma.coinWallet.upsert.mockResolvedValue(wallet);
      prisma.coinWallet.updateMany.mockResolvedValue({ count: 0 });

      await expect(service.lockCoin(1, 50)).rejects.toThrow(
        'Saldo koin tidak mencukupi untuk dikunci',
      );
    });

    it('should throw BadRequestException if amount <= 0', async () => {
      await expect(service.lockCoin(1, 0)).rejects.toThrow(BadRequestException);
    });

    it('should throw BadRequestException if amount exceeds INT32 max', async () => {
      await expect(service.lockCoin(1, 3_000_000_000)).rejects.toThrow(
        new BadRequestException(
          'Jumlah koin yang dikunci melebihi batas maksimum',
        ),
      );
      expect(prisma.$transaction).not.toHaveBeenCalled();
    });

    it('should throw BadRequestException if current lockedBalance + amount exceeds INT32 max', async () => {
      const wallet = {
        id: 1,
        userId: 1,
        balance: 500_000_000,
        lockedBalance: 2_000_000_000,
      };
      prisma.coinWallet.upsert.mockResolvedValue(wallet);

      await expect(service.lockCoin(1, 200_000_000)).rejects.toThrow(
        new BadRequestException(
          'Jumlah koin yang dikunci melebihi batas maksimum',
        ),
      );
      expect(prisma.coinWallet.updateMany).not.toHaveBeenCalled();
    });
  });

  describe('unlockCoin', () => {
    it('should atomically release coins from locked escrow to balance', async () => {
      const wallet = { id: 1, userId: 1, balance: 20, lockedBalance: 50 };
      const updatedWallet = { id: 1, userId: 1, balance: 50, lockedBalance: 20 };

      prisma.coinWallet.upsert.mockResolvedValue(wallet);
      prisma.coinWallet.updateMany.mockResolvedValue({ count: 1 });
      prisma.coinWallet.findUniqueOrThrow.mockResolvedValue(updatedWallet);

      const result = await service.unlockCoin(1, 30);
      expect(prisma.coinWallet.updateMany).toHaveBeenCalledWith({
        where: { id: 1, lockedBalance: { gte: 30 } },
        data: {
          lockedBalance: { decrement: 30 },
          balance: { increment: 30 },
        },
      });
      expect(prisma.coinWallet.findUniqueOrThrow).toHaveBeenCalledWith({
        where: { id: 1 },
      });
      expect(result).toEqual(updatedWallet);
    });

    it('should throw BadRequestException if lockedBalance < amount (updateMany count === 0)', async () => {
      const wallet = { id: 1, userId: 1, balance: 20, lockedBalance: 10 };
      prisma.coinWallet.upsert.mockResolvedValue(wallet);
      prisma.coinWallet.updateMany.mockResolvedValue({ count: 0 });

      await expect(service.unlockCoin(1, 30)).rejects.toThrow(
        'Saldo terkunci tidak mencukupi untuk dibuka',
      );
    });

    it('should throw BadRequestException if amount <= 0', async () => {
      await expect(service.unlockCoin(1, 0)).rejects.toThrow(BadRequestException);
    });
  });

  describe('transferLockedCoin', () => {
    it('should transfer locked coins to target wallet and record audit transactions', async () => {
      const sourceWallet = { id: 1, uuid: 'source-uuid', userId: 1, balance: 0, lockedBalance: 100 };
      const targetWallet = { id: 2, uuid: 'target-uuid', userId: 2, balance: 50, lockedBalance: 0 };
      const updatedSource = { ...sourceWallet, lockedBalance: 60 };
      const updatedTarget = { ...targetWallet, balance: 90 };
      const targetTx = { id: 10, walletId: 2, amount: 40, transactionType: CoinTransactionType.TOPUP };

      prisma.coinWallet.upsert.mockResolvedValue(sourceWallet);
      prisma.coinWallet.findUnique.mockResolvedValue(targetWallet);
      prisma.coinWallet.updateMany.mockResolvedValue({ count: 1 });
      prisma.coinWallet.findUniqueOrThrow.mockResolvedValue(updatedSource);
      prisma.coinWallet.update.mockResolvedValue(updatedTarget);

      prisma.coinTransaction.create
        .mockResolvedValueOnce({ id: 9, walletId: 1, amount: 40, transactionType: CoinTransactionType.DEDUCTION })
        .mockResolvedValueOnce(targetTx);

      const result = await service.transferLockedCoin(1, 'target-uuid', 40, 'Transfer hadiah');
      expect(result).toEqual({
        sourceWallet: updatedSource,
        targetWallet: updatedTarget,
        transaction: targetTx,
      });
      expect(prisma.coinWallet.updateMany).toHaveBeenCalledWith({
        where: { id: 1, lockedBalance: { gte: 40 } },
        data: { lockedBalance: { decrement: 40 } },
      });
      expect(prisma.coinWallet.findUniqueOrThrow).toHaveBeenCalledWith({
        where: { id: 1 },
      });
      expect(prisma.coinWallet.update).toHaveBeenCalledWith({
        where: { id: 2 },
        data: { balance: { increment: 40 } },
      });
    });

    it('should throw BadRequestException if source lockedBalance < amount (updateMany count === 0)', async () => {
      const sourceWallet = { id: 1, uuid: 'source-uuid', userId: 1, balance: 0, lockedBalance: 20 };
      const targetWallet = { id: 2, uuid: 'target-uuid', userId: 2, balance: 50, lockedBalance: 0 };

      prisma.coinWallet.upsert.mockResolvedValue(sourceWallet);
      prisma.coinWallet.findUnique.mockResolvedValue(targetWallet);
      prisma.coinWallet.updateMany.mockResolvedValue({ count: 0 });

      await expect(service.transferLockedCoin(1, 'target-uuid', 50)).rejects.toThrow(
        'Saldo terkunci tidak mencukupi',
      );
    });

    it('should throw BadRequestException if target wallet not found', async () => {
      const sourceWallet = { id: 1, uuid: 'source-uuid', userId: 1, balance: 0, lockedBalance: 100 };
      prisma.coinWallet.upsert.mockResolvedValue(sourceWallet);
      prisma.coinWallet.findUnique.mockResolvedValue(null);

      await expect(service.transferLockedCoin(1, 'invalid-target-uuid', 50)).rejects.toThrow(
        'Dompet tujuan tidak valid atau tidak ditemukan',
      );
    });

    it('should throw BadRequestException if target is user own wallet', async () => {
      const sourceWallet = { id: 1, uuid: 'same-uuid', userId: 1, balance: 0, lockedBalance: 100 };
      prisma.coinWallet.upsert.mockResolvedValue(sourceWallet);
      prisma.coinWallet.findUnique.mockResolvedValue(sourceWallet);

      await expect(service.transferLockedCoin(1, 'same-uuid', 50)).rejects.toThrow(
        'Tidak dapat mentransfer ke dompet sendiri',
      );
    });

    it('should throw BadRequestException if amount <= 0', async () => {
      await expect(service.transferLockedCoin(1, 'target-uuid', 0)).rejects.toThrow(BadRequestException);
    });
  });

  describe('getTransactionHistory', () => {
    it('should return paginated transaction history for user', async () => {
      const wallet = { id: 1, userId: 1 };
      const transactions = [
        { id: 1, walletId: 1, amount: 100, transactionType: CoinTransactionType.TOPUP, createdAt: new Date() },
      ];

      prisma.coinWallet.upsert.mockResolvedValue(wallet);
      prisma.coinTransaction.findMany.mockResolvedValue(transactions);
      prisma.coinTransaction.count.mockResolvedValue(1);

      const result = await service.getTransactionHistory(1, { page: 1, limit: 10, type: CoinTransactionType.TOPUP });
      expect(result).toEqual({
        items: transactions,
        total: 1,
        page: 1,
        limit: 10,
      });
      expect(prisma.coinTransaction.findMany).toHaveBeenCalledWith({
        where: { walletId: 1, transactionType: CoinTransactionType.TOPUP },
        skip: 0,
        take: 10,
        orderBy: { createdAt: 'desc' },
      });
    });
  });

  describe('transaction passthrough (tx)', () => {
    const createMockTx = () => ({
      coinWallet: {
        findUnique: vi.fn(),
        findUniqueOrThrow: vi.fn(),
        upsert: vi.fn(),
        update: vi.fn(),
        updateMany: vi.fn(),
      },
      coinTransaction: {
        create: vi.fn(),
      },
    });

    it('getWallet should use provided tx instead of prisma client', async () => {
      const mockTx = createMockTx();
      const mockWallet = { id: 1, userId: 1, balance: 100, lockedBalance: 0 };
      mockTx.coinWallet.upsert.mockResolvedValue(mockWallet);

      const result = await service.getWallet(1, mockTx as any);

      expect(result).toEqual(mockWallet);
      expect(mockTx.coinWallet.upsert).toHaveBeenCalledWith({
        where: { userId: 1 },
        update: {},
        create: {
          userId: 1,
          balance: 0,
          lockedBalance: 0,
        },
      });
      expect(prisma.coinWallet.upsert).not.toHaveBeenCalled();
      expect(prisma.$transaction).not.toHaveBeenCalled();
    });

    it('lockCoin should execute directly on provided tx without opening nested $transaction', async () => {
      const mockTx = createMockTx();
      const wallet = { id: 1, userId: 1, balance: 100, lockedBalance: 0 };
      const updatedWallet = { id: 1, userId: 1, balance: 60, lockedBalance: 40 };
      mockTx.coinWallet.upsert.mockResolvedValue(wallet);
      mockTx.coinWallet.updateMany.mockResolvedValue({ count: 1 });
      mockTx.coinWallet.findUniqueOrThrow.mockResolvedValue(updatedWallet);

      const result = await service.lockCoin(1, 40, mockTx as any);

      expect(result).toEqual(updatedWallet);
      expect(prisma.$transaction).not.toHaveBeenCalled();
      expect(prisma.coinWallet.upsert).not.toHaveBeenCalled();
      expect(prisma.coinWallet.updateMany).not.toHaveBeenCalled();
      expect(prisma.coinWallet.findUniqueOrThrow).not.toHaveBeenCalled();
      expect(mockTx.coinWallet.updateMany).toHaveBeenCalledWith({
        where: {
          id: 1,
          balance: { gte: 40 },
          lockedBalance: { lte: 2_147_483_647 - 40 },
        },
        data: {
          balance: { decrement: 40 },
          lockedBalance: { increment: 40 },
        },
      });
    });

    it('unlockCoin should execute directly on provided tx without opening nested $transaction', async () => {
      const mockTx = createMockTx();
      const wallet = { id: 1, userId: 1, balance: 20, lockedBalance: 50 };
      const updatedWallet = { id: 1, userId: 1, balance: 50, lockedBalance: 20 };
      mockTx.coinWallet.upsert.mockResolvedValue(wallet);
      mockTx.coinWallet.updateMany.mockResolvedValue({ count: 1 });
      mockTx.coinWallet.findUniqueOrThrow.mockResolvedValue(updatedWallet);

      const result = await service.unlockCoin(1, 30, mockTx as any);

      expect(result).toEqual(updatedWallet);
      expect(prisma.$transaction).not.toHaveBeenCalled();
      expect(prisma.coinWallet.upsert).not.toHaveBeenCalled();
      expect(prisma.coinWallet.updateMany).not.toHaveBeenCalled();
      expect(prisma.coinWallet.findUniqueOrThrow).not.toHaveBeenCalled();
      expect(mockTx.coinWallet.updateMany).toHaveBeenCalledWith({
        where: { id: 1, lockedBalance: { gte: 30 } },
        data: {
          lockedBalance: { decrement: 30 },
          balance: { increment: 30 },
        },
      });
    });

    it('transferLockedCoin should execute directly on provided tx without opening nested $transaction', async () => {
      const mockTx = createMockTx();
      const sourceWallet = { id: 1, uuid: 'source-uuid', userId: 1, balance: 0, lockedBalance: 100 };
      const targetWallet = { id: 2, uuid: 'target-uuid', userId: 2, balance: 50, lockedBalance: 0 };
      const updatedSource = { ...sourceWallet, lockedBalance: 60 };
      const updatedTarget = { ...targetWallet, balance: 90 };
      const targetTx = { id: 10, walletId: 2, amount: 40, transactionType: CoinTransactionType.TOPUP };

      mockTx.coinWallet.upsert.mockResolvedValue(sourceWallet);
      mockTx.coinWallet.findUnique.mockResolvedValue(targetWallet);
      mockTx.coinWallet.updateMany.mockResolvedValue({ count: 1 });
      mockTx.coinWallet.findUniqueOrThrow.mockResolvedValue(updatedSource);
      mockTx.coinWallet.update.mockResolvedValue(updatedTarget);
      mockTx.coinTransaction.create
        .mockResolvedValueOnce({ id: 9, walletId: 1, amount: 40, transactionType: CoinTransactionType.DEDUCTION })
        .mockResolvedValueOnce(targetTx);

      const result = await service.transferLockedCoin(1, 'target-uuid', 40, 'Hadiah diskusi', mockTx as any);

      expect(result).toEqual({
        sourceWallet: updatedSource,
        targetWallet: updatedTarget,
        transaction: targetTx,
      });
      expect(prisma.$transaction).not.toHaveBeenCalled();
      expect(prisma.coinWallet.upsert).not.toHaveBeenCalled();
      expect(prisma.coinWallet.findUnique).not.toHaveBeenCalled();
      expect(prisma.coinWallet.updateMany).not.toHaveBeenCalled();
      expect(prisma.coinWallet.findUniqueOrThrow).not.toHaveBeenCalled();
      expect(prisma.coinWallet.update).not.toHaveBeenCalled();
      expect(prisma.coinTransaction.create).not.toHaveBeenCalled();
      expect(mockTx.coinTransaction.create).toHaveBeenCalledTimes(2);
    });
  });
});
