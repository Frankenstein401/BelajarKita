import { Test, TestingModule } from '@nestjs/testing';
import { WalletController } from './wallet.controller.js';
import { WalletService } from './wallet.service.js';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { CoinTransactionType } from '../generated/prisma/enums.js';
import { describe, it, expect, beforeEach, vi } from 'vitest';

describe('WalletController', () => {
  let controller: WalletController;
  let service: {
    getWallet: any;
    creditBalance: any;
    debitBalance: any;
    lockCoin: any;
    unlockCoin: any;
    transferLockedCoin: any;
    getTransactionHistory: any;
  };

  beforeEach(async () => {
    service = {
      getWallet: vi.fn(),
      creditBalance: vi.fn(),
      debitBalance: vi.fn(),
      lockCoin: vi.fn(),
      unlockCoin: vi.fn(),
      transferLockedCoin: vi.fn(),
      getTransactionHistory: vi.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [WalletController],
      providers: [
        {
          provide: WalletService,
          useValue: service,
        },
        {
          provide: JwtService,
          useValue: {
            verifyAsync: vi.fn(),
          },
        },
        {
          provide: ConfigService,
          useValue: {
            get: vi.fn().mockReturnValue('test_secret'),
          },
        },
      ],
    }).compile();

    controller = module.get<WalletController>(WalletController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should return current user wallet', async () => {
    const mockWallet = { id: 1, userId: 10, balance: 100, lockedBalance: 0 };
    service.getWallet.mockResolvedValue(mockWallet);

    const result = await controller.getMyWallet(10);
    expect(result).toEqual(mockWallet);
    expect(service.getWallet).toHaveBeenCalledWith(10);
  });

  it('should call topUp (creditBalance)', async () => {
    const mockResult = {
      wallet: { id: 1, userId: 10, balance: 100 },
      transaction: { id: 1, amount: 100 },
    };
    service.creditBalance.mockResolvedValue(mockResult);

    const result = await controller.topUp(10, { amount: 100, description: 'Topup coin' });
    expect(result).toEqual(mockResult);
    expect(service.creditBalance).toHaveBeenCalledWith(
      10,
      100,
      CoinTransactionType.TOPUP,
      'Topup coin',
    );
  });

  it('should call lockCoin', async () => {
    const mockWallet = { id: 1, userId: 10, balance: 50, lockedBalance: 50 };
    service.lockCoin.mockResolvedValue(mockWallet);

    const result = await controller.lockCoin(10, { amount: 50 });
    expect(result).toEqual(mockWallet);
    expect(service.lockCoin).toHaveBeenCalledWith(10, 50);
  });

  it('should call unlockCoin', async () => {
    const mockWallet = { id: 1, userId: 10, balance: 100, lockedBalance: 0 };
    service.unlockCoin.mockResolvedValue(mockWallet);

    const result = await controller.unlockCoin(10, { amount: 50 });
    expect(result).toEqual(mockWallet);
    expect(service.unlockCoin).toHaveBeenCalledWith(10, 50);
  });

  it('should call transferLockedCoin', async () => {
    const mockTransferResult = {
      sourceWallet: { id: 1, lockedBalance: 20 },
      targetWallet: { id: 2, balance: 80 },
      transaction: { id: 5, amount: 30 },
    };
    service.transferLockedCoin.mockResolvedValue(mockTransferResult);

    const result = await controller.transferLockedCoin(10, {
      targetWalletUuid: 'target-uuid',
      amount: 30,
      description: 'Hadiah',
    });
    expect(result).toEqual(mockTransferResult);
    expect(service.transferLockedCoin).toHaveBeenCalledWith(
      10,
      'target-uuid',
      30,
      'Hadiah',
    );
  });

  it('should call getTransactionHistory', async () => {
    const historyResult = { items: [], total: 0, page: 1, limit: 10 };
    service.getTransactionHistory.mockResolvedValue(historyResult);

    const result = await controller.getTransactions(10, { page: 1, limit: 10 });
    expect(result).toEqual(historyResult);
    expect(service.getTransactionHistory).toHaveBeenCalledWith(10, { page: 1, limit: 10 });
  });
});
