import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateMembershipPlanDto } from './dto/create-membership-plan.dto.js';
import { UpdateMembershipPlanDto } from './dto/update-membership-plan.dto.js';
import { QueryMembershipPlanDto } from './dto/query-membership-plan.dto.js';

@Injectable()
export class MembershipService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateMembershipPlanDto) {
    return this.prisma.membershipPlan.create({
      data: {
        planName: dto.planName,
        planType: dto.planType,
        maxMembers: dto.maxMembers ?? 1,
        durationDays: dto.durationDays ?? 30,
        priceIdr: dto.priceIdr,
        bonusCoinPerMember: dto.bonusCoinPerMember ?? 0,
        isActive: dto.isActive ?? true,
      },
    });
  }

  async findAllActive(query?: QueryMembershipPlanDto) {
    const where: any = {
      deletedAt: null,
      isActive: true,
    };

    if (query?.planType) {
      where.planType = query.planType;
    }

    if (query?.search) {
      where.planName = {
        contains: query.search,
        mode: 'insensitive',
      };
    }

    return this.prisma.membershipPlan.findMany({
      where,
      orderBy: {
        priceIdr: 'asc',
      },
    });
  }

  async findAllAdmin(query?: QueryMembershipPlanDto) {
    const page = query?.page && query.page > 0 ? query.page : 1;
    const limit = query?.limit && query.limit > 0 ? query.limit : 10;
    const skip = (page - 1) * limit;

    const where: any = {
      deletedAt: null,
    };

    if (query?.planType) {
      where.planType = query.planType;
    }

    if (query?.isActive !== undefined) {
      where.isActive = query.isActive;
    }

    if (query?.search) {
      where.planName = {
        contains: query.search,
        mode: 'insensitive',
      };
    }

    const [items, total] = await Promise.all([
      this.prisma.membershipPlan.findMany({
        where,
        skip,
        take: limit,
        orderBy: {
          createdAt: 'desc',
        },
      }),
      this.prisma.membershipPlan.count({ where }),
    ]);

    return {
      items,
      total,
      page,
      limit,
    };
  }

  async findOne(id: number) {
    const plan = await this.prisma.membershipPlan.findFirst({
      where: {
        id,
        deletedAt: null,
      },
    });

    if (!plan) {
      throw new NotFoundException(`Paket membership dengan ID ${id} tidak ditemukan`);
    }

    return plan;
  }

  async update(id: number, dto: UpdateMembershipPlanDto) {
    await this.findOne(id);

    return this.prisma.membershipPlan.update({
      where: { id },
      data: {
        ...(dto.planName !== undefined && { planName: dto.planName }),
        ...(dto.planType !== undefined && { planType: dto.planType }),
        ...(dto.maxMembers !== undefined && { maxMembers: dto.maxMembers }),
        ...(dto.durationDays !== undefined && { durationDays: dto.durationDays }),
        ...(dto.priceIdr !== undefined && { priceIdr: dto.priceIdr }),
        ...(dto.bonusCoinPerMember !== undefined && { bonusCoinPerMember: dto.bonusCoinPerMember }),
        ...(dto.isActive !== undefined && { isActive: dto.isActive }),
      },
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.membershipPlan.update({
      where: { id },
      data: {
        deletedAt: new Date(),
      },
    });
  }
}
