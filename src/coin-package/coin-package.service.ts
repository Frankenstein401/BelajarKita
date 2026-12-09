import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateCoinPackageDto } from './dto/create-coin-package.dto.js';
import { UpdateCoinPackageDto } from './dto/update-coin-package.dto.js';
import { QueryCoinPackageDto } from './dto/query-coin-package.dto.js';

@Injectable()
export class CoinPackageService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateCoinPackageDto) {
    return this.prisma.coinPackage.create({
      data: {
        packageName: dto.packageName,
        coinAmount: dto.coinAmount,
        priceIdr: dto.priceIdr,
        isActive: dto.isActive ?? true,
      },
    });
  }

  async findAllActive(query?: QueryCoinPackageDto) {
    const where: any = {
      deletedAt: null,
      isActive: true,
    };

    if (query?.search) {
      where.packageName = {
        contains: query.search,
        mode: 'insensitive',
      };
    }

    return this.prisma.coinPackage.findMany({
      where,
      orderBy: {
        priceIdr: 'asc',
      },
    });
  }

  async findAllAdmin(query?: QueryCoinPackageDto) {
    const page = query?.page && query.page > 0 ? query.page : 1;
    const limit = query?.limit && query.limit > 0 ? query.limit : 10;
    const skip = (page - 1) * limit;

    const where: any = {
      deletedAt: null,
    };

    if (query?.isActive !== undefined) {
      where.isActive = query.isActive;
    }

    if (query?.search) {
      where.packageName = {
        contains: query.search,
        mode: 'insensitive',
      };
    }

    const [items, total] = await Promise.all([
      this.prisma.coinPackage.findMany({
        where,
        skip,
        take: limit,
        orderBy: {
          createdAt: 'desc',
        },
      }),
      this.prisma.coinPackage.count({ where }),
    ]);

    return {
      items,
      total,
      page,
      limit,
    };
  }

  async findOne(id: number) {
    const coinPackage = await this.prisma.coinPackage.findFirst({
      where: {
        id,
        deletedAt: null,
      },
    });

    if (!coinPackage) {
      throw new NotFoundException(`Paket koin dengan ID ${id} tidak ditemukan`);
    }

    return coinPackage;
  }

  async update(id: number, dto: UpdateCoinPackageDto) {
    await this.findOne(id);

    return this.prisma.coinPackage.update({
      where: { id },
      data: {
        ...(dto.packageName !== undefined && { packageName: dto.packageName }),
        ...(dto.coinAmount !== undefined && { coinAmount: dto.coinAmount }),
        ...(dto.priceIdr !== undefined && { priceIdr: dto.priceIdr }),
        ...(dto.isActive !== undefined && { isActive: dto.isActive }),
      },
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.coinPackage.update({
      where: { id },
      data: {
        deletedAt: new Date(),
      },
    });
  }
}
