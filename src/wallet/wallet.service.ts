import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import type { Prisma } from '../generated/prisma/client.js';
import { CoinTransactionType } from '../generated/prisma/enums.js';
import { QueryTransactionDto } from './dto/query-transaction.dto.js';

const MAX_INT32 = 2_147_483_647;

@Injectable()
export class WalletService {
  constructor(private readonly prisma: PrismaService) {}

  async getWallet(userId: number, tx?: Prisma.TransactionClient) {
    const db: Prisma.TransactionClient = tx ?? this.prisma;
    return db.coinWallet.upsert({
      where: { userId },
      update: {},
      create: {
        userId,
        balance: 0,
        lockedBalance: 0,
      },
    });
  }

  async creditBalance(
    userId: number,
    amount: number,
    txType: CoinTransactionType,
    description?: string,
  ) {
    if (amount <= 0) {
      throw new BadRequestException('Jumlah koin harus lebih besar dari 0');
    }

    return this.prisma.$transaction(async (tx) => {
      const wallet = await tx.coinWallet.upsert({
        where: { userId },
        update: {},
        create: { userId, balance: 0, lockedBalance: 0 },
      });

      const updatedWallet = await tx.coinWallet.update({
        where: { id: wallet.id },
        data: {
          balance: { increment: amount },
        },
      });

      const transaction = await tx.coinTransaction.create({
        data: {
          walletId: wallet.id,
          amount,
          transactionType: txType,
          description: description ?? null,
        },
      });

      return { wallet: updatedWallet, transaction };
    });
  }

  async debitBalance(
    userId: number,
    amount: number,
    txType: CoinTransactionType,
    description?: string,
  ) {
    if (amount <= 0) {
      throw new BadRequestException('Jumlah koin harus lebih besar dari 0');
    }

    return this.prisma.$transaction(async (tx) => {
      const wallet = await tx.coinWallet.upsert({
        where: { userId },
        update: {},
        create: { userId, balance: 0, lockedBalance: 0 },
      });

      const updateResult = await tx.coinWallet.updateMany({
        where: {
          id: wallet.id,
          balance: { gte: amount },
        },
        data: {
          balance: { decrement: amount },
        },
      });

      if (updateResult.count === 0) {
        throw new BadRequestException('Saldo tidak mencukupi');
      }

      const updatedWallet = await tx.coinWallet.findUniqueOrThrow({
        where: { id: wallet.id },
      });

      const transaction = await tx.coinTransaction.create({
        data: {
          walletId: wallet.id,
          amount,
          transactionType: txType,
          description: description ?? null,
        },
      });

      return { wallet: updatedWallet, transaction };
    });
  }

  async lockCoin(userId: number, amount: number, tx?: Prisma.TransactionClient) {
    if (amount <= 0) {
      throw new BadRequestException('Jumlah koin harus lebih besar dari 0');
    }

    if (!Number.isInteger(amount) || amount > MAX_INT32) {
      throw new BadRequestException(
        'Jumlah koin yang dikunci melebihi batas maksimum',
      );
    }

    const execute = async (db: Prisma.TransactionClient) => {
      const wallet = await db.coinWallet.upsert({
        where: { userId },
        update: {},
        create: { userId, balance: 0, lockedBalance: 0 },
      });

      const currentLocked = Number(wallet.lockedBalance ?? 0);
      if (currentLocked + amount > MAX_INT32) {
        throw new BadRequestException(
          'Jumlah koin yang dikunci melebihi batas maksimum',
        );
      }

      const updateResult = await db.coinWallet.updateMany({
        where: {
          id: wallet.id,
          balance: { gte: amount },
          lockedBalance: { lte: MAX_INT32 - amount },
        },
        data: {
          balance: { decrement: amount },
          lockedBalance: { increment: amount },
        },
      });

      if (updateResult.count === 0) {
        const latest = await db.coinWallet.findUnique({
          where: { id: wallet.id },
          select: { lockedBalance: true },
        });
        if (latest && Number(latest.lockedBalance ?? 0) + amount > MAX_INT32) {
          throw new BadRequestException(
            'Jumlah koin yang dikunci melebihi batas maksimum',
          );
        }
        throw new BadRequestException('Saldo koin tidak mencukupi untuk dikunci');
      }

      return db.coinWallet.findUniqueOrThrow({
        where: { id: wallet.id },
      });
    };

    return tx ? execute(tx) : this.prisma.$transaction(execute);
  }

  async unlockCoin(userId: number, amount: number, tx?: Prisma.TransactionClient) {
    if (amount <= 0) {
      throw new BadRequestException('Jumlah koin harus lebih besar dari 0');
    }

    const execute = async (db: Prisma.TransactionClient) => {
      const wallet = await db.coinWallet.upsert({
        where: { userId },
        update: {},
        create: { userId, balance: 0, lockedBalance: 0 },
      });

      const updateResult = await db.coinWallet.updateMany({
        where: {
          id: wallet.id,
          lockedBalance: { gte: amount },
        },
        data: {
          lockedBalance: { decrement: amount },
          balance: { increment: amount },
        },
      });

      if (updateResult.count === 0) {
        throw new BadRequestException('Saldo terkunci tidak mencukupi untuk dibuka');
      }

      return db.coinWallet.findUniqueOrThrow({
        where: { id: wallet.id },
      });
    };

    return tx ? execute(tx) : this.prisma.$transaction(execute);
  }

  async transferLockedCoin(
    sourceUserId: number,
    targetWalletUuid: string,
    amount: number,
    description?: string,
    tx?: Prisma.TransactionClient,
  ) {
    if (amount <= 0) {
      throw new BadRequestException('Jumlah koin harus lebih besar dari 0');
    }

    const execute = async (db: Prisma.TransactionClient) => {
      const sourceWallet = await db.coinWallet.upsert({
        where: { userId: sourceUserId },
        update: {},
        create: { userId: sourceUserId, balance: 0, lockedBalance: 0 },
      });

      const targetWallet = await db.coinWallet.findUnique({
        where: { uuid: targetWalletUuid },
      });

      if (!targetWallet) {
        throw new BadRequestException('Dompet tujuan tidak valid atau tidak ditemukan');
      }

      if (targetWallet.id === sourceWallet.id || targetWallet.userId === sourceUserId) {
        throw new BadRequestException('Tidak dapat mentransfer ke dompet sendiri');
      }

      const updateResult = await db.coinWallet.updateMany({
        where: {
          id: sourceWallet.id,
          lockedBalance: { gte: amount },
        },
        data: {
          lockedBalance: { decrement: amount },
        },
      });

      if (updateResult.count === 0) {
        throw new BadRequestException('Saldo terkunci tidak mencukupi');
      }

      const updatedSourceWallet = await db.coinWallet.findUniqueOrThrow({
        where: { id: sourceWallet.id },
      });

      const updatedTargetWallet = await db.coinWallet.update({
        where: { id: targetWallet.id },
        data: {
          balance: { increment: amount },
        },
      });

      // Audit deduction transaction for source wallet
      await db.coinTransaction.create({
        data: {
          walletId: sourceWallet.id,
          amount,
          transactionType: CoinTransactionType.DEDUCTION,
          description: description ?? `Transfer koin terkunci ke dompet ${targetWalletUuid}`,
        },
      });

      // Audit credit transaction for target wallet
      const targetTransaction = await db.coinTransaction.create({
        data: {
          walletId: targetWallet.id,
          amount,
          transactionType: CoinTransactionType.TOPUP,
          description: description ?? 'Penerimaan transfer koin terkunci',
        },
      });

      return {
        sourceWallet: updatedSourceWallet,
        targetWallet: updatedTargetWallet,
        transaction: targetTransaction,
      };
    };

    return tx ? execute(tx) : this.prisma.$transaction(execute);
  }

  async getTransactionHistory(userId: number, query: QueryTransactionDto) {
    const wallet = await this.getWallet(userId);

    const page = query?.page && query.page > 0 ? query.page : 1;
    const limit = query?.limit && query.limit > 0 ? query.limit : 10;
    const skip = (page - 1) * limit;

    const where: any = {
      walletId: wallet.id,
    };

    if (query?.type) {
      where.transactionType = query.type;
    }

    const [items, total] = await Promise.all([
      this.prisma.coinTransaction.findMany({
        where,
        skip,
        take: limit,
        orderBy: {
          createdAt: 'desc',
        },
      }),
      this.prisma.coinTransaction.count({ where }),
    ]);

    return {
      items,
      total,
      page,
      limit,
    };
  }
}
