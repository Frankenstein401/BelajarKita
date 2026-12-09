import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { ConflictException, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { vi, describe, beforeEach, it, expect } from 'vitest';

describe('AuthService', () => {
  let service: AuthService;
  let prisma: {
    user: any;
    userProfile: any;
    coinWallet: any;
    $transaction: any;
  };
  let jwtService: {
    signAsync: any;
    verifyAsync: any;
  };

  beforeEach(async () => {
    prisma = {
      user: {
        findFirst: vi.fn(),
        findUnique: vi.fn(),
        create: vi.fn(),
      },
      userProfile: {
        create: vi.fn(),
      },
      coinWallet: {
        create: vi.fn(),
      },
      $transaction: vi.fn(),
    };

    jwtService = {
      signAsync: vi.fn().mockResolvedValue('mock_jwt_token'),
      verifyAsync: vi.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: PrismaService,
          useValue: prisma,
        },
        {
          provide: JwtService,
          useValue: jwtService,
        },
        {
          provide: ConfigService,
          useValue: {
            get: vi.fn().mockReturnValue('test_secret'),
          },
        },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should throw ConflictException if username already exists during register', async () => {
    prisma.user.findFirst.mockResolvedValue({
      id: 1,
      username: 'kenstein',
      email: 'other@example.com',
    });

    await expect(
      service.register({
        username: 'kenstein',
        email: 'kenstein@example.com',
        password: 'password123',
      }),
    ).rejects.toThrow(ConflictException);
  });

  it('should register successfully and return accessToken with user profile and wallet', async () => {
    prisma.user.findFirst.mockResolvedValue(null);
    type MockRegisterTx = {
      user: { create: ReturnType<typeof vi.fn> };
      userProfile: { create: ReturnType<typeof vi.fn> };
      coinWallet: { create: ReturnType<typeof vi.fn> };
    };
    prisma.$transaction.mockImplementation(
      async (callback: (tx: MockRegisterTx) => Promise<unknown>) => {
      return callback({
        user: {
          create: vi.fn().mockResolvedValue({
            id: 1,
            uuid: 'user-uuid-1',
            username: 'kenstein',
            email: 'kenstein@example.com',
            role: 'USER',
          }),
        },
        userProfile: {
          create: vi.fn().mockResolvedValue({
            id: 1,
            userId: 1,
            fullName: 'Ken Stein',
            avatarUrl: 'https://api.dicebear.com/9.x/bottts/svg?seed=kenstein',
            reputationPoints: 0,
          }),
        },
        coinWallet: {
          create: vi.fn().mockResolvedValue({
            id: 1,
            userId: 1,
            balance: 0,
            lockedBalance: 0,
          }),
        },
      });
    });

    const result = await service.register({
      username: 'kenstein',
      email: 'kenstein@example.com',
      password: 'password123',
      fullName: 'Ken Stein',
    });

    expect(result.accessToken).toBe('mock_jwt_token');
    expect(result.user.username).toBe('kenstein');
    expect(result.user.profile.avatarUrl).toContain('dicebear');
  });

  it('should throw UnauthorizedException if password does not match on login', async () => {
    const hashed = await bcrypt.hash('correct_password', 10);
    prisma.user.findFirst.mockResolvedValue({
      id: 1,
      username: 'kenstein',
      passwordHash: hashed,
      status: true,
      profile: null,
      wallet: null,
    });

    await expect(
      service.login({
        identifier: 'kenstein',
        password: 'wrong_password',
      }),
    ).rejects.toThrow(UnauthorizedException);
  });

  it('should login successfully with valid password', async () => {
    const hashed = await bcrypt.hash('secret123', 10);
    prisma.user.findFirst.mockResolvedValue({
      id: 1,
      uuid: 'uuid-1',
      username: 'kenstein',
      email: 'ken@example.com',
      role: 'USER',
      passwordHash: hashed,
      status: true,
      profile: {
        fullName: 'Ken Stein',
        avatarUrl: 'avatar.svg',
        reputationPoints: 10,
      },
      wallet: {
        balance: 100,
        lockedBalance: 0,
      },
    });

    const result = await service.login({
      identifier: 'kenstein',
      password: 'secret123',
    });

    expect(result.accessToken).toBe('mock_jwt_token');
    expect(result.user.username).toBe('kenstein');
    expect(result.user.wallet).not.toBeNull();
    if (result.user.wallet) {
      expect(result.user.wallet.balance).toBe(100);
    }
  });
});
