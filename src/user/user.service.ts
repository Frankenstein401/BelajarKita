import { randomBytes } from 'node:crypto';
import { mkdir, unlink, writeFile } from 'node:fs/promises';
import { basename, join } from 'node:path';
import {
  Injectable,
  NotFoundException,
  BadRequestException,
  UnauthorizedException,
  ConflictException,
} from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service.js';
import type { Prisma } from '../generated/prisma/client.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateProfileDto } from './dto/update-profile.dto.js';
import { UpdateAvatarDto } from './dto/update-avatar.dto.js';
import { ChangePasswordDto } from './dto/change-password.dto.js';
import { ChangeEmailDto } from './dto/change-email.dto.js';
import { Role } from '../generated/prisma/enums.js';
import {
  generateDefaultAvatar,
  generatePresetAvatar,
} from '../common/utils/avatar.util.js';

export interface UploadedAvatarFile {
  originalname: string;
  mimetype: string;
  size: number;
  buffer: Buffer;
}

export const MAX_AVATAR_FILE_SIZE = 2 * 1024 * 1024; // 2 MB

const ALLOWED_AVATAR_MIMES = new Set([
  'image/png',
  'image/jpeg',
  'image/jpg',
  'image/webp',
  'image/gif',
]);

function detectImageExtension(buffer: Buffer): 'png' | 'jpg' | 'webp' | 'gif' | null {
  if (buffer.length < 12) return null;

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47
  ) {
    return 'png';
  }

  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return 'jpg';
  }

  // GIF: GIF87a or GIF89a
  const gifHeader = buffer.subarray(0, 6).toString('ascii');
  if (gifHeader === 'GIF87a' || gifHeader === 'GIF89a') {
    return 'gif';
  }

  // WebP: RIFF....WEBP
  const riff = buffer.subarray(0, 4).toString('ascii');
  const webp = buffer.subarray(8, 12).toString('ascii');
  if (riff === 'RIFF' && webp === 'WEBP') {
    return 'webp';
  }

  return null;
}

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createUserDto: CreateUserDto) {
    const existing = await this.prisma.user.findFirst({
      where: {
        OR: [{ username: createUserDto.username }, { email: createUserDto.email }],
      },
    });

    if (existing) {
      throw new ConflictException('Username atau email sudah terdaftar');
    }

    const passwordHash = await bcrypt.hash(createUserDto.password, 10);
    const defaultAvatarUrl = generateDefaultAvatar(createUserDto.username);

    return this.prisma.$transaction(async (tx) => {
      const newUser = await tx.user.create({
        data: {
          username: createUserDto.username,
          email: createUserDto.email,
          passwordHash,
          role: createUserDto.role ?? Role.USER,
          status: true,
        },
        select: {
          id: true,
          uuid: true,
          username: true,
          email: true,
          role: true,
          createdAt: true,
          updatedAt: true,
        },
      });

      await tx.userProfile.create({
        data: {
          userId: newUser.id,
          fullName: createUserDto.username,
          avatarUrl: defaultAvatarUrl,
          reputationPoints: 0,
        },
      });

      await tx.coinWallet.create({
        data: {
          userId: newUser.id,
          balance: 0,
          lockedBalance: 0,
        },
      });

      return newUser;
    });
  }

  async getProfile(userId: number) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: {
        profile: true,
        wallet: true,
      },
    });

    if (!user || user.deletedAt) {
      throw new NotFoundException('Profil pengguna tidak ditemukan');
    }

    return {
      id: user.id,
      uuid: user.uuid,
      username: user.username,
      email: user.email,
      role: user.role,
      status: user.status,
      createdAt: user.createdAt,
      profile: user.profile,
      wallet: user.wallet,
    };
  }

  async getPublicProfile(uuid: string) {
    const user = await this.prisma.user.findUnique({
      where: { uuid },
      select: {
        uuid: true,
        username: true,
        role: true,
        createdAt: true,
        profile: {
          select: {
            fullName: true,
            avatarUrl: true,
            bio: true,
            gradeLevel: true,
            schoolName: true,
            reputationPoints: true,
          },
        },
      },
    });

    if (!user) {
      throw new NotFoundException('Pengguna tidak ditemukan');
    }

    return user;
  }

  async updateProfile(userId: number, dto: UpdateProfileDto) {
    const profile = await this.prisma.userProfile.findUnique({
      where: { userId },
    });

    if (!profile) {
      throw new NotFoundException('Profil tidak ditemukan');
    }

    const updated = await this.prisma.userProfile.update({
      where: { userId },
      data: {
        fullName: dto.fullName !== undefined ? dto.fullName : profile.fullName,
        noHandphone: dto.noHandphone !== undefined ? dto.noHandphone : profile.noHandphone,
        bio: dto.bio !== undefined ? dto.bio : profile.bio,
        gradeLevel: dto.gradeLevel !== undefined ? dto.gradeLevel : profile.gradeLevel,
        schoolName: dto.schoolName !== undefined ? dto.schoolName : profile.schoolName,
      },
    });

    return {
      message: 'Profil berhasil diperbarui',
      profile: updated,
    };
  }

  async updateAvatar(userId: number, dto: UpdateAvatarDto, username?: string) {
    let newAvatarUrl: string;

    if (dto.avatarUrl) {
      newAvatarUrl = dto.avatarUrl;
    } else if (dto.presetStyle) {
      const seed = dto.presetSeed || username || `user-${userId}`;
      newAvatarUrl = generatePresetAvatar(dto.presetStyle, seed);
    } else {
      newAvatarUrl = generateDefaultAvatar(username || `user-${userId}`);
    }

    const updated = await this.prisma.userProfile.update({
      where: { userId },
      data: { avatarUrl: newAvatarUrl },
    });

    return {
      message: 'Avatar berhasil diperbarui',
      avatarUrl: updated.avatarUrl,
    };
  }

  async uploadAvatar(
    userId: number,
    file: UploadedAvatarFile | undefined,
    baseUrl: string,
  ) {
    if (!file || !file.buffer || file.buffer.length === 0) {
      throw new BadRequestException('File gambar avatar wajib diunggah');
    }

    if (file.size > MAX_AVATAR_FILE_SIZE || file.buffer.length > MAX_AVATAR_FILE_SIZE) {
      throw new BadRequestException('Ukuran file avatar maksimal 2 MB');
    }

    if (!ALLOWED_AVATAR_MIMES.has(file.mimetype.toLowerCase())) {
      throw new BadRequestException('Format file harus berupa PNG, JPG, WebP, atau GIF');
    }

    const detectedExt = detectImageExtension(file.buffer);
    if (!detectedExt) {
      throw new BadRequestException(
        'Isi file tidak valid sebagai gambar PNG, JPG, WebP, atau GIF',
      );
    }

    const profile = await this.prisma.userProfile.findUnique({
      where: { userId },
    });

    if (!profile) {
      throw new NotFoundException('Profil pengguna tidak ditemukan');
    }

    const avatarsDir = join(process.cwd(), 'uploads', 'avatars');
    await mkdir(avatarsDir, { recursive: true });

    const filename = `avatar-${userId}-${Date.now()}-${randomBytes(6).toString('hex')}.${detectedExt}`;
    const filePath = join(avatarsDir, filename);
    await writeFile(filePath, file.buffer);

    const normalizedBase = baseUrl.replace(/\/+$/, '');
    const newAvatarUrl = `${normalizedBase}/uploads/avatars/${filename}`;

    const updated = await this.prisma.userProfile.update({
      where: { userId },
      data: { avatarUrl: newAvatarUrl },
    });

    // Best-effort cleanup of previous locally uploaded avatar file
    if (profile.avatarUrl && profile.avatarUrl.includes('/uploads/avatars/')) {
      const oldName = basename(profile.avatarUrl.split('?')[0]);
      if (oldName && oldName !== filename && oldName.startsWith(`avatar-${userId}-`)) {
        await unlink(join(avatarsDir, oldName)).catch(() => undefined);
      }
    }

    return {
      message: 'Foto avatar berhasil diunggah',
      avatarUrl: updated.avatarUrl,
    };
  }

  async changePassword(userId: number, dto: ChangePasswordDto) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundException('Pengguna tidak ditemukan');
    }

    const isValid = await bcrypt.compare(dto.currentPassword, user.passwordHash);
    if (!isValid) {
      throw new UnauthorizedException('Kata sandi saat ini salah');
    }

    if (dto.currentPassword === dto.newPassword) {
      throw new BadRequestException('Kata sandi baru tidak boleh sama dengan kata sandi lama');
    }

    const newHash = await bcrypt.hash(dto.newPassword, 10);
    await this.prisma.user.update({
      where: { id: userId },
      data: { passwordHash: newHash },
    });

    return {
      message: 'Kata sandi berhasil diubah',
    };
  }

  async changeEmail(userId: number, dto: ChangeEmailDto) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundException('Pengguna tidak ditemukan');
    }

    const isValid = await bcrypt.compare(dto.password, user.passwordHash);
    if (!isValid) {
      throw new UnauthorizedException('Kata sandi verifikasi salah');
    }

    const emailInUse = await this.prisma.user.findUnique({
      where: { email: dto.newEmail },
    });

    if (emailInUse && emailInUse.id !== userId) {
      throw new ConflictException('Email baru sudah digunakan pengguna lain');
    }

    const updated = await this.prisma.user.update({
      where: { id: userId },
      data: { email: dto.newEmail },
      select: { id: true, uuid: true, email: true },
    });

    return {
      message: 'Email berhasil diperbarui',
      user: updated,
    };
  }

  async deactivateAccount(userId: number) {
    await this.prisma.user.update({
      where: { id: userId },
      data: {
        status: false,
        deletedAt: new Date(),
      },
    });

    return {
      message: 'Akun berhasil dinonaktifkan',
    };
  }

  async addReputation(userId: number, points: number, tx?: Prisma.TransactionClient) {
    const db: Prisma.TransactionClient = tx ?? this.prisma;
    const profile = await db.userProfile.findUnique({
      where: { userId },
    });

    if (!profile) {
      throw new NotFoundException('Profil pengguna tidak ditemukan');
    }

    const updated = await db.userProfile.update({
      where: { userId },
      data: {
        reputationPoints: {
          increment: points,
        },
      },
    });

    return {
      message: `Poin reputasi berhasil disesuaikan (${points >= 0 ? '+' : ''}${points})`,
      currentReputationPoints: updated.reputationPoints,
    };
  }

  async findAll(page = 1, limit = 20) {
    const skip = (page - 1) * limit;

    const [total, users] = await Promise.all([
      this.prisma.user.count({ where: { deletedAt: null } }),
      this.prisma.user.findMany({
        where: { deletedAt: null },
        skip,
        take: limit,
        select: {
          id: true,
          uuid: true,
          username: true,
          email: true,
          role: true,
          status: true,
          createdAt: true,
          profile: true,
          wallet: true,
        },
        orderBy: { createdAt: 'desc' },
      }),
    ]);

    return {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
      data: users,
    };
  }

  async findOne(id: number) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      include: {
        profile: true,
        wallet: true,
      },
    });

    if (!user || user.deletedAt) {
      throw new NotFoundException(`Pengguna dengan ID ${id} tidak ditemukan`);
    }

    return user;
  }
}
