import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { CoinPackageService } from './coin-package.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { describe, it, expect, beforeEach, vi } from 'vitest';

describe('CoinPackageService', () => {
  let service: CoinPackageService;
  let prisma: {
    coinPackage: {
      create: any;
      findMany: any;
      findFirst: any;
      update: any;
      count: any;
    };
  };

  beforeEach(async () => {
    prisma = {
      coinPackage: {
        create: vi.fn(),
        findMany: vi.fn(),
        findFirst: vi.fn(),
        update: vi.fn(),
        count: vi.fn(),
      },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CoinPackageService,
        {
          provide: PrismaService,
          useValue: prisma,
        },
      ],
    }).compile();

    service = module.get<CoinPackageService>(CoinPackageService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create a new coin package', async () => {
      const dto = { packageName: 'Paket Hemat', coinAmount: 100, priceIdr: 25000, isActive: true };
      const expected = { id: 1, uuid: 'cp-uuid-1', ...dto, createdAt: new Date(), updatedAt: new Date(), deletedAt: null };
      prisma.coinPackage.create.mockResolvedValue(expected);

      const result = await service.create(dto);
      expect(prisma.coinPackage.create).toHaveBeenCalledWith({
        data: {
          packageName: dto.packageName,
          coinAmount: dto.coinAmount,
          priceIdr: dto.priceIdr,
          isActive: true,
        },
      });
      expect(result).toEqual(expected);
    });
  });

  describe('findAllActive', () => {
    it('should return active coin packages', async () => {
      const packages = [
        { id: 1, packageName: 'Paket 1', coinAmount: 100, priceIdr: 20000, isActive: true, deletedAt: null },
      ];
      prisma.coinPackage.findMany.mockResolvedValue(packages);

      const result = await service.findAllActive({ search: 'Paket' });
      expect(prisma.coinPackage.findMany).toHaveBeenCalledWith({
        where: {
          deletedAt: null,
          isActive: true,
          packageName: { contains: 'Paket', mode: 'insensitive' },
        },
        orderBy: { priceIdr: 'asc' },
      });
      expect(result).toEqual(packages);
    });
  });

  describe('findAllAdmin', () => {
    it('should return paginated list of coin packages', async () => {
      const packages = [
        { id: 1, packageName: 'Paket 1', coinAmount: 100, priceIdr: 20000, isActive: true, deletedAt: null },
      ];
      prisma.coinPackage.findMany.mockResolvedValue(packages);
      prisma.coinPackage.count.mockResolvedValue(1);

      const result = await service.findAllAdmin({ page: 1, limit: 10, isActive: true });
      expect(result).toEqual({
        items: packages,
        total: 1,
        page: 1,
        limit: 10,
      });
    });
  });

  describe('findOne', () => {
    it('should return coin package by id', async () => {
      const expected = { id: 1, packageName: 'Paket 1', deletedAt: null };
      prisma.coinPackage.findFirst.mockResolvedValue(expected);

      const result = await service.findOne(1);
      expect(result).toEqual(expected);
    });

    it('should throw NotFoundException if not found', async () => {
      prisma.coinPackage.findFirst.mockResolvedValue(null);

      await expect(service.findOne(999)).rejects.toThrow(NotFoundException);
    });
  });

  describe('update', () => {
    it('should update coin package', async () => {
      const existing = { id: 1, packageName: 'Old Name', deletedAt: null };
      prisma.coinPackage.findFirst.mockResolvedValue(existing);
      prisma.coinPackage.update.mockResolvedValue({ ...existing, packageName: 'New Name' });

      const result = await service.update(1, { packageName: 'New Name' });
      expect(prisma.coinPackage.update).toHaveBeenCalledWith({
        where: { id: 1 },
        data: { packageName: 'New Name' },
      });
      expect(result.packageName).toBe('New Name');
    });
  });

  describe('remove', () => {
    it('should soft delete coin package', async () => {
      const existing = { id: 1, packageName: 'Old Name', deletedAt: null };
      prisma.coinPackage.findFirst.mockResolvedValue(existing);
      prisma.coinPackage.update.mockResolvedValue({ ...existing, deletedAt: new Date() });

      const result = await service.remove(1);
      expect(prisma.coinPackage.update).toHaveBeenCalledWith({
        where: { id: 1 },
        data: { deletedAt: expect.any(Date) },
      });
      expect(result.deletedAt).toBeDefined();
    });
  });
});
