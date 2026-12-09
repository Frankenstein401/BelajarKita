import { unlink } from 'node:fs/promises';
import { basename, join } from 'node:path';
import { Test, TestingModule } from '@nestjs/testing';
import { BadRequestException, NotFoundException } from '@nestjs/common';
import { MAX_AVATAR_FILE_SIZE, UserService } from './user.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { vi } from 'vitest';

describe('UserService', () => {
  let service: UserService;
  let prisma: {
    user: any;
    userProfile: any;
    coinWallet: any;
    $transaction: any;
  };

  beforeEach(async () => {
    prisma = {
      user: {
        create: vi.fn(),
        findMany: vi.fn(),
        findUnique: vi.fn(),
        findFirst: vi.fn(),
        update: vi.fn(),
        count: vi.fn(),
      },
      userProfile: {
        create: vi.fn(),
        findUnique: vi.fn(),
        update: vi.fn(),
      },
      coinWallet: {
        create: vi.fn(),
        findUnique: vi.fn(),
      },
      $transaction: vi.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UserService,
        {
          provide: PrismaService,
          useValue: prisma,
        },
      ],
    }).compile();

    service = module.get<UserService>(UserService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should get personal profile', async () => {
    const mockUser = {
      id: 1,
      uuid: 'uuid-1',
      username: 'kenstein',
      email: 'kenstein@example.com',
      role: 'USER',
      status: true,
      createdAt: new Date(),
      profile: { fullName: 'Ken Stein', avatarUrl: 'avatar.svg' },
      wallet: { balance: 0, lockedBalance: 0 },
    };
    prisma.user.findUnique.mockResolvedValue(mockUser);

    const result = await service.getProfile(1);
    expect(result.username).toBe('kenstein');
    expect(result.profile).not.toBeNull();
    if (result.profile) {
      expect(result.profile.fullName).toBe('Ken Stein');
    }
  });

  it('should update profile fields', async () => {
    prisma.userProfile.findUnique.mockResolvedValue({
      id: 1,
      userId: 1,
      fullName: 'Old Name',
      bio: null,
      gradeLevel: null,
      schoolName: null,
      noHandphone: null,
    });
    prisma.userProfile.update.mockResolvedValue({
      id: 1,
      userId: 1,
      fullName: 'New Name',
      bio: 'New Bio',
    });

    const result = await service.updateProfile(1, { fullName: 'New Name', bio: 'New Bio' });
    expect(result.message).toContain('berhasil');
    expect(result.profile.fullName).toBe('New Name');
  });

  it('should add reputation points', async () => {
    prisma.userProfile.findUnique.mockResolvedValue({ id: 1, userId: 1, reputationPoints: 10 });
    prisma.userProfile.update.mockResolvedValue({ id: 1, userId: 1, reputationPoints: 25 });

    const result = await service.addReputation(1, 15);
    expect(result.currentReputationPoints).toBe(25);
  });

  describe('addReputation transaction passthrough (tx)', () => {
    it('should adjust positive reputation points using provided tx without touching prisma', async () => {
      const mockTx = {
        userProfile: {
          findUnique: vi.fn().mockResolvedValue({ id: 1, userId: 1, reputationPoints: 10 }),
          update: vi.fn().mockResolvedValue({ id: 1, userId: 1, reputationPoints: 25 }),
        },
      };

      const result = await service.addReputation(1, 15, mockTx as any);

      expect(result).toEqual({
        message: 'Poin reputasi berhasil disesuaikan (+15)',
        currentReputationPoints: 25,
      });
      expect(mockTx.userProfile.findUnique).toHaveBeenCalledWith({ where: { userId: 1 } });
      expect(mockTx.userProfile.update).toHaveBeenCalledWith({
        where: { userId: 1 },
        data: { reputationPoints: { increment: 15 } },
      });
      expect(prisma.userProfile.findUnique).not.toHaveBeenCalled();
      expect(prisma.userProfile.update).not.toHaveBeenCalled();
    });

    it('should adjust negative reputation points using provided tx', async () => {
      const mockTx = {
        userProfile: {
          findUnique: vi.fn().mockResolvedValue({ id: 1, userId: 1, reputationPoints: 10 }),
          update: vi.fn().mockResolvedValue({ id: 1, userId: 1, reputationPoints: 9 }),
        },
      };

      const result = await service.addReputation(1, -1, mockTx as any);

      expect(result).toEqual({
        message: 'Poin reputasi berhasil disesuaikan (-1)',
        currentReputationPoints: 9,
      });
      expect(prisma.userProfile.findUnique).not.toHaveBeenCalled();
      expect(prisma.userProfile.update).not.toHaveBeenCalled();
    });

    it('should throw NotFoundException when profile is missing in provided tx', async () => {
      const mockTx = {
        userProfile: {
          findUnique: vi.fn().mockResolvedValue(null),
          update: vi.fn(),
        },
      };

      await expect(service.addReputation(999, 10, mockTx as any)).rejects.toThrow(
        new NotFoundException('Profil pengguna tidak ditemukan'),
      );
      expect(mockTx.userProfile.update).not.toHaveBeenCalled();
      expect(prisma.userProfile.findUnique).not.toHaveBeenCalled();
      expect(prisma.userProfile.update).not.toHaveBeenCalled();
    });
  });

  describe('uploadAvatar', () => {
    const validPngBuffer = Buffer.from([
      0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00, 0x00, 0x0d,
    ]);

    it('should save valid PNG file and return public avatarUrl', async () => {
      prisma.userProfile.findUnique.mockResolvedValue({
        id: 1,
        userId: 42,
        avatarUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=test',
      });
      prisma.userProfile.update.mockImplementation(async ({ data }: any) => ({
        userId: 42,
        avatarUrl: data.avatarUrl,
      }));

      const result = await service.uploadAvatar(
        42,
        {
          originalname: 'me.png',
          mimetype: 'image/png',
          size: validPngBuffer.length,
          buffer: validPngBuffer,
        },
        'http://localhost:3000',
      );

      expect(result.message).toBe('Foto avatar berhasil diunggah');
      expect(result.avatarUrl).toMatch(
        /^http:\/\/localhost:3000\/uploads\/avatars\/avatar-42-\d+-[a-f0-9]+\.png$/,
      );

      // Cleanup test file from disk
      if (result.avatarUrl) {
        const fname = basename(result.avatarUrl);
        await unlink(join(process.cwd(), 'uploads', 'avatars', fname)).catch(() => undefined);
      }
    });

    it('should reject when file is missing', async () => {
      await expect(
        service.uploadAvatar(42, undefined, 'http://localhost:3000'),
      ).rejects.toThrow(BadRequestException);
    });

    it('should reject unsupported MIME type or forged magic bytes', async () => {
      await expect(
        service.uploadAvatar(
          42,
          {
            originalname: 'fake.png',
            mimetype: 'image/png',
            size: 16,
            buffer: Buffer.from('not-a-real-image'),
          },
          'http://localhost:3000',
        ),
      ).rejects.toThrow(BadRequestException);
    });

    it('should reject file larger than 2 MB', async () => {
      await expect(
        service.uploadAvatar(
          42,
          {
            originalname: 'huge.png',
            mimetype: 'image/png',
            size: MAX_AVATAR_FILE_SIZE + 1,
            buffer: validPngBuffer,
          },
          'http://localhost:3000',
        ),
      ).rejects.toThrow(BadRequestException);
    });
  });
});
