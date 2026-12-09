import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  Req,
  UseGuards,
  UseInterceptors,
  UploadedFile,
  ParseIntPipe,
  BadRequestException,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import type { Request } from 'express';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiQuery,
  ApiConsumes,
  ApiBody,
} from '@nestjs/swagger';
import {
  UserService,
  MAX_AVATAR_FILE_SIZE,
  type UploadedAvatarFile,
} from './user.service.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateProfileDto } from './dto/update-profile.dto.js';
import { UpdateAvatarDto } from './dto/update-avatar.dto.js';
import { ChangePasswordDto } from './dto/change-password.dto.js';
import { ChangeEmailDto } from './dto/change-email.dto.js';
import { AddReputationDto } from './dto/add-reputation.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { CurrentUser } from '../auth/decorators/current-user.decorator.js';
import type { AuthenticatedUser } from '../auth/decorators/current-user.decorator.js';
import { Role } from '../generated/prisma/enums.js';

@ApiTags('User & Profile')
@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('profile')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Mendapatkan profil lengkap pengguna yang sedang login' })
  @ApiResponse({ status: 200, description: 'Profil pengguna' })
  getMyProfile(@CurrentUser('id') userId: number) {
    return this.userService.getProfile(userId);
  }

  @Patch('profile')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Memperbarui profil (nama, bio, tingkat kelas, sekolah, no hp)' })
  @ApiResponse({ status: 200, description: 'Profil berhasil diperbarui' })
  updateProfile(
    @CurrentUser('id') userId: number,
    @Body() updateProfileDto: UpdateProfileDto,
  ) {
    return this.userService.updateProfile(userId, updateProfileDto);
  }

  @Patch('avatar')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Memperbarui avatar pengguna (URL eksternal atau pilihan preset Dicebear tanpa upload file)',
  })
  @ApiResponse({ status: 200, description: 'Avatar berhasil diperbarui' })
  updateAvatar(
    @CurrentUser() user: AuthenticatedUser,
    @Body() updateAvatarDto: UpdateAvatarDto,
  ) {
    return this.userService.updateAvatar(user.id, updateAvatarDto, user.username);
  }

  @Post('avatar/upload')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      required: ['file'],
      properties: {
        file: {
          type: 'string',
          format: 'binary',
          description: 'File foto avatar (PNG, JPG, WebP, GIF; maks. 2 MB)',
        },
      },
    },
  })
  @ApiOperation({
    summary: 'Mengunggah file foto avatar pengguna (multipart/form-data, field: file, maks. 2 MB)',
  })
  @ApiResponse({
    status: 201,
    description: 'Foto avatar berhasil diunggah',
    schema: {
      type: 'object',
      properties: {
        message: { type: 'string', example: 'Foto avatar berhasil diunggah' },
        avatarUrl: {
          type: 'string',
          nullable: true,
          example: 'http://localhost:3000/uploads/avatars/avatar-2-1763770000000-a1b2c3.png',
        },
      },
    },
  })
  @UseInterceptors(
    FileInterceptor('file', {
      limits: { fileSize: MAX_AVATAR_FILE_SIZE },
      fileFilter: (_req, file, cb) => {
        const allowed = /^image\/(png|jpe?g|webp|gif)$/i.test(file.mimetype);
        if (!allowed) {
          cb(
            new BadRequestException('Format file harus berupa PNG, JPG, WebP, atau GIF'),
            false,
          );
          return;
        }
        cb(null, true);
      },
    }),
  )
  uploadAvatar(
    @CurrentUser('id') userId: number,
    @UploadedFile() file: UploadedAvatarFile | undefined,
    @Req() req: Request,
  ) {
    const baseUrl =
      process.env.APP_URL?.trim() ||
      `${req.protocol}://${req.get('host') ?? `localhost:${process.env.PORT ?? 3000}`}`;
    return this.userService.uploadAvatar(userId, file, baseUrl);
  }

  @Patch('change-password')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Mengubah kata sandi pengguna' })
  @ApiResponse({ status: 200, description: 'Kata sandi berhasil diubah' })
  changePassword(
    @CurrentUser('id') userId: number,
    @Body() changePasswordDto: ChangePasswordDto,
  ) {
    return this.userService.changePassword(userId, changePasswordDto);
  }

  @Patch('change-email')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Mengubah email pengguna' })
  @ApiResponse({ status: 200, description: 'Email berhasil diperbarui' })
  changeEmail(
    @CurrentUser('id') userId: number,
    @Body() changeEmailDto: ChangeEmailDto,
  ) {
    return this.userService.changeEmail(userId, changeEmailDto);
  }

  @Delete('account')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Menonaktifkan akun sendiri (soft delete)' })
  @ApiResponse({ status: 200, description: 'Akun dinonaktifkan' })
  deactivateAccount(@CurrentUser('id') userId: number) {
    return this.userService.deactivateAccount(userId);
  }

  @Get('public/:uuid')
  @ApiOperation({ summary: 'Melihat profil publik pengguna berdasarkan UUID' })
  @ApiResponse({ status: 200, description: 'Data profil publik' })
  getPublicProfile(@Param('uuid') uuid: string) {
    return this.userService.getPublicProfile(uuid);
  }

  // ================= ADMIN ENDPOINTS =================

  @Post(':id/reputation')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: '[Admin] Menambah atau mengurangi poin reputasi siswa' })
  @ApiResponse({ status: 200, description: 'Poin reputasi berhasil disesuaikan' })
  addReputation(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: AddReputationDto,
  ) {
    return this.userService.addReputation(id, dto.points);
  }

  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: '[Admin] Menampilkan daftar seluruh pengguna' })
  @ApiQuery({ name: 'page', required: false, example: 1 })
  @ApiQuery({ name: 'limit', required: false, example: 20 })
  findAll(
    @Query('page') page = '1',
    @Query('limit') limit = '20',
  ) {
    return this.userService.findAll(+page, +limit);
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: '[Admin] Membuat pengguna baru langsung' })
  create(@Body() createUserDto: CreateUserDto) {
    return this.userService.create(createUserDto);
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: '[Admin] Mendapatkan detail pengguna berdasarkan ID internal' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.userService.findOne(id);
  }
}
