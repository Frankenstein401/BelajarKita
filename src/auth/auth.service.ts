import {
  Injectable,
  ConflictException,
  UnauthorizedException,
  NotFoundException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service.js';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';
import { Role } from '../generated/prisma/enums.js';
import { generateDefaultAvatar } from '../common/utils/avatar.util.js';
import { AuthenticatedUser } from './decorators/current-user.decorator.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async register(registerDto: RegisterDto) {
    const existingUser = await this.prisma.user.findFirst({
      where: {
        OR: [{ username: registerDto.username }, { email: registerDto.email }],
      },
    });

    if (existingUser) {
      if (existingUser.username === registerDto.username) {
        throw new ConflictException('Username sudah digunakan');
      }
      if (existingUser.email === registerDto.email) {
        throw new ConflictException('Email sudah digunakan');
      }
    }

    const passwordHash = await bcrypt.hash(registerDto.password, 10);
    const defaultFullName = registerDto.fullName?.trim() || registerDto.username;
    const defaultAvatarUrl = generateDefaultAvatar(registerDto.username, defaultFullName);

    const newUser = await this.prisma.$transaction(async (tx) => {
      const user = await tx.user.create({
        data: {
          username: registerDto.username,
          email: registerDto.email,
          passwordHash,
          role: Role.USER,
          status: true,
        },
      });

      const profile = await tx.userProfile.create({
        data: {
          userId: user.id,
          fullName: defaultFullName,
          avatarUrl: defaultAvatarUrl,
          reputationPoints: 0,
        },
      });

      const wallet = await tx.coinWallet.create({
        data: {
          userId: user.id,
          balance: 0,
          lockedBalance: 0,
        },
      });

      return {
        ...user,
        profile,
        wallet,
      };
    });

    const accessToken = await this.signToken({
      id: newUser.id,
      uuid: newUser.uuid,
      username: newUser.username,
      role: newUser.role,
    });

    return {
      message: 'Registrasi berhasil',
      accessToken,
      user: {
        id: newUser.id,
        uuid: newUser.uuid,
        username: newUser.username,
        email: newUser.email,
        role: newUser.role,
        profile: {
          fullName: newUser.profile.fullName,
          avatarUrl: newUser.profile.avatarUrl,
          reputationPoints: newUser.profile.reputationPoints,
        },
        wallet: {
          balance: newUser.wallet.balance,
          lockedBalance: newUser.wallet.lockedBalance,
        },
      },
    };
  }

  async login(loginDto: LoginDto) {
    const user = await this.prisma.user.findFirst({
      where: {
        OR: [{ username: loginDto.identifier }, { email: loginDto.identifier }],
        deletedAt: null,
      },
      include: {
        profile: true,
        wallet: true,
      },
    });

    if (!user) {
      throw new UnauthorizedException('Kredensial login tidak valid');
    }

    if (!user.status) {
      throw new UnauthorizedException('Akun Anda dinonaktifkan. Silakan hubungi admin');
    }

    const isPasswordValid = await bcrypt.compare(loginDto.password, user.passwordHash);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Kredensial login tidak valid');
    }

    const accessToken = await this.signToken({
      id: user.id,
      uuid: user.uuid,
      username: user.username,
      role: user.role,
    });

    return {
      message: 'Login berhasil',
      accessToken,
      user: {
        id: user.id,
        uuid: user.uuid,
        username: user.username,
        email: user.email,
        role: user.role,
        profile: user.profile
          ? {
              fullName: user.profile.fullName,
              avatarUrl: user.profile.avatarUrl,
              gradeLevel: user.profile.gradeLevel,
              schoolName: user.profile.schoolName,
              reputationPoints: user.profile.reputationPoints,
            }
          : null,
        wallet: user.wallet
          ? {
              balance: user.wallet.balance,
              lockedBalance: user.wallet.lockedBalance,
            }
          : null,
      },
    };
  }

  async getMe(userId: number) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: {
        profile: true,
        wallet: true,
      },
    });

    if (!user || user.deletedAt) {
      throw new NotFoundException('Pengguna tidak ditemukan');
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

  private async signToken(payload: AuthenticatedUser): Promise<string> {
    const secret = this.configService.get<string>('JWT_SECRET') ?? 'belajar_kita_secret_jwt_key_2026';
    const expiresIn = this.configService.get<string>('JWT_EXPIRES_IN') ?? '7d';

    return this.jwtService.signAsync(payload, {
      secret,
      expiresIn: expiresIn as any,
    });
  }
}
