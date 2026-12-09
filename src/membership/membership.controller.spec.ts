import { Test, TestingModule } from '@nestjs/testing';
import { MembershipController } from './membership.controller.js';
import { MembershipService } from './membership.service.js';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { MembershipPlanType } from '../generated/prisma/enums.js';
import { describe, it, expect, beforeEach, vi } from 'vitest';

describe('MembershipController', () => {
  let controller: MembershipController;
  let service: {
    findAllActive: any;
    findAllAdmin: any;
    findOne: any;
    create: any;
    update: any;
    remove: any;
  };

  beforeEach(async () => {
    service = {
      findAllActive: vi.fn(),
      findAllAdmin: vi.fn(),
      findOne: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
      remove: vi.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [MembershipController],
      providers: [
        {
          provide: MembershipService,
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

    controller = module.get<MembershipController>(MembershipController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should call findAllActive', async () => {
    service.findAllActive.mockResolvedValue([]);
    const result = await controller.findAllActive({});
    expect(result).toEqual([]);
    expect(service.findAllActive).toHaveBeenCalled();
  });

  it('should call findAllAdmin', async () => {
    const adminResult = { items: [], total: 0, page: 1, limit: 10 };
    service.findAllAdmin.mockResolvedValue(adminResult);
    const result = await controller.findAllAdmin({});
    expect(result).toEqual(adminResult);
    expect(service.findAllAdmin).toHaveBeenCalled();
  });

  it('should call findOne', async () => {
    const plan = { id: 1, planName: 'Mandiri' };
    service.findOne.mockResolvedValue(plan);
    const result = await controller.findOne(1);
    expect(result).toEqual(plan);
    expect(service.findOne).toHaveBeenCalledWith(1);
  });

  it('should call create', async () => {
    const dto = { planName: 'Mandiri', priceIdr: 75000, planType: MembershipPlanType.INDIVIDUAL };
    service.create.mockResolvedValue({ id: 1, ...dto });
    const result = await controller.create(dto);
    expect(result.id).toBe(1);
    expect(service.create).toHaveBeenCalledWith(dto);
  });

  it('should call update', async () => {
    const dto = { planName: 'Updated Mandiri' };
    service.update.mockResolvedValue({ id: 1, planName: 'Updated Mandiri' });
    const result = await controller.update(1, dto);
    expect(result.planName).toBe('Updated Mandiri');
    expect(service.update).toHaveBeenCalledWith(1, dto);
  });

  it('should call remove', async () => {
    service.remove.mockResolvedValue({ id: 1, deletedAt: new Date() });
    const result = await controller.remove(1);
    expect(result.deletedAt).toBeDefined();
    expect(service.remove).toHaveBeenCalledWith(1);
  });
});
