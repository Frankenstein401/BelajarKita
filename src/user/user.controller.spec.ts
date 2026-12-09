import { Test, TestingModule } from '@nestjs/testing';
import { UserController } from './user.controller.js';
import { UserService } from './user.service.js';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { vi } from 'vitest';

describe('UserController', () => {
  let controller: UserController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UserController],
      providers: [
        {
          provide: UserService,
          useValue: {
            create: vi.fn(),
            findAll: vi.fn(),
            findOne: vi.fn(),
            getProfile: vi.fn(),
            getPublicProfile: vi.fn(),
            updateProfile: vi.fn(),
            updateAvatar: vi.fn(),
            uploadAvatar: vi.fn(),
            changePassword: vi.fn(),
            changeEmail: vi.fn(),
            deactivateAccount: vi.fn(),
            addReputation: vi.fn(),
          },
        },
        {
          provide: JwtService,
          useValue: {
            verifyAsync: vi.fn(),
            signAsync: vi.fn(),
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

    controller = module.get<UserController>(UserController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should delegate uploadAvatar with computed baseUrl', async () => {
    const mockFile = {
      originalname: 'photo.png',
      mimetype: 'image/png',
      size: 64,
      buffer: Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0]),
    };
    const mockReq = {
      protocol: 'http',
      get: vi.fn().mockReturnValue('localhost:3000'),
    } as any;
    const expected = {
      message: 'Foto avatar berhasil diunggah',
      avatarUrl: 'http://localhost:3000/uploads/avatars/avatar-7-123.png',
    };
    const userService = (controller as any).userService;
    userService.uploadAvatar.mockResolvedValue(expected);

    const res = await controller.uploadAvatar(7, mockFile, mockReq);
    expect(res).toEqual(expected);
    expect(userService.uploadAvatar).toHaveBeenCalledWith(7, mockFile, 'http://localhost:3000');
  });
});
