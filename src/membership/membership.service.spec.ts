import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { MembershipService } from './membership.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { MembershipPlanType } from '../generated/prisma/enums.js';
import { describe, it, expect, beforeEach, vi } from 'vitest';

describe('MembershipService', () => {
  let service: MembershipService;
  let prisma: {
    membershipPlan: {
      create: any;
      findMany: any;
      findFirst: any;
      update: any;
      count: any;
    };
  };

  beforeEach(async () => {
    prisma = {
      membershipPlan: {
        create: vi.fn(),
        findMany: vi.fn(),
        findFirst: vi.fn(),
        update: vi.fn(),
        count: vi.fn(),
      },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        MembershipService,
        {
          provide: PrismaService,
          useValue: prisma,
        },
      ],
    }).compile();

    service = module.get<MembershipService>(MembershipService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create a new membership plan', async () => {
      const dto = {
        planName: 'Paket Belajar Mandiri',
        planType: MembershipPlanType.INDIVIDUAL,
        maxMembers: 1,
        durationDays: 30,
        priceIdr: 75000,
        bonusCoinPerMember: 50,
        isActive: true,
      };
      const expected = { id: 1, uuid: 'mp-uuid-1', ...dto, createdAt: new Date(), updatedAt: new Date(), deletedAt: null };
      prisma.membershipPlan.create.mockResolvedValue(expected);

      const result = await service.create(dto);
      expect(prisma.membershipPlan.create).toHaveBeenCalledWith({
        data: {
          planName: dto.planName,
          planType: dto.planType,
          maxMembers: 1,
          durationDays: 30,
          priceIdr: dto.priceIdr,
          bonusCoinPerMember: 50,
          isActive: true,
        },
      });
      expect(result).toEqual(expected);
    });
  });

  describe('findAllActive', () => {
    it('should return active membership plans with filters', async () => {
      const plans = [
        {
          id: 1,
          planName: 'Paket Individu',
          planType: MembershipPlanType.INDIVIDUAL,
          priceIdr: 75000,
          isActive: true,
          deletedAt: null,
        },
      ];
      prisma.membershipPlan.findMany.mockResolvedValue(plans);

      const result = await service.findAllActive({
        planType: MembershipPlanType.INDIVIDUAL,
        search: 'Individu',
      });
      expect(prisma.membershipPlan.findMany).toHaveBeenCalledWith({
        where: {
          deletedAt: null,
          isActive: true,
          planType: MembershipPlanType.INDIVIDUAL,
          planName: { contains: 'Individu', mode: 'insensitive' },
        },
        orderBy: { priceIdr: 'asc' },
      });
      expect(result).toEqual(plans);
    });
  });

  describe('findAllAdmin', () => {
    it('should return paginated list of membership plans for admin', async () => {
      const plans = [
        { id: 1, planName: 'Paket 1', isActive: true, deletedAt: null },
      ];
      prisma.membershipPlan.findMany.mockResolvedValue(plans);
      prisma.membershipPlan.count.mockResolvedValue(1);

      const result = await service.findAllAdmin({ page: 1, limit: 10 });
      expect(result).toEqual({
        items: plans,
        total: 1,
        page: 1,
        limit: 10,
      });
    });
  });

  describe('findOne', () => {
    it('should return plan by id', async () => {
      const expected = { id: 1, planName: 'Paket 1', deletedAt: null };
      prisma.membershipPlan.findFirst.mockResolvedValue(expected);

      const result = await service.findOne(1);
      expect(result).toEqual(expected);
    });

    it('should throw NotFoundException if not found', async () => {
      prisma.membershipPlan.findFirst.mockResolvedValue(null);

      await expect(service.findOne(999)).rejects.toThrow(NotFoundException);
    });
  });

  describe('update', () => {
    it('should update membership plan', async () => {
      const existing = { id: 1, planName: 'Old Plan', deletedAt: null };
      prisma.membershipPlan.findFirst.mockResolvedValue(existing);
      prisma.membershipPlan.update.mockResolvedValue({ ...existing, planName: 'New Plan' });

      const result = await service.update(1, { planName: 'New Plan' });
      expect(prisma.membershipPlan.update).toHaveBeenCalledWith({
        where: { id: 1 },
        data: { planName: 'New Plan' },
      });
      expect(result.planName).toBe('New Plan');
    });
  });

  describe('remove', () => {
    it('should soft delete membership plan', async () => {
      const existing = { id: 1, planName: 'Old Plan', deletedAt: null };
      prisma.membershipPlan.findFirst.mockResolvedValue(existing);
      prisma.membershipPlan.update.mockResolvedValue({ ...existing, deletedAt: new Date() });

      const result = await service.remove(1);
      expect(prisma.membershipPlan.update).toHaveBeenCalledWith({
        where: { id: 1 },
        data: { deletedAt: expect.any(Date) },
      });
      expect(result.deletedAt).toBeDefined();
    });
  });
});
