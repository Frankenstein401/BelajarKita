import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  ParseIntPipe,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { TryoutService } from './tryout.service.js';
import { AttemptService } from '../attempt/attempt.service.js';
import { CreateProgramDto } from './dto/create-program.dto.js';
import { UpdateProgramDto } from './dto/update-program.dto.js';
import { CreatePackageDto } from './dto/create-package.dto.js';
import { UpdatePackageDto } from './dto/update-package.dto.js';
import { QueryPackageDto } from './dto/query-package.dto.js';
import { CreateSubtestDto } from './dto/create-subtest.dto.js';
import { UpdateSubtestDto } from './dto/update-subtest.dto.js';
import { CreateQuestionDto } from './dto/create-question.dto.js';
import { UpdateQuestionDto } from './dto/update-question.dto.js';
import { UpdateOptionDto } from './dto/update-option.dto.js';
import { QueryLeaderboardDto } from './dto/query-leaderboard.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { CurrentUser } from '../auth/decorators/current-user.decorator.js';
import { Role } from '../generated/prisma/enums.js';

@ApiTags('Tryout & CBT')
@Controller('tryouts')
export class TryoutController {
  constructor(
    private readonly tryoutService: TryoutService,
    private readonly attemptService: AttemptService,
  ) {}

  // =========================================================================
  // LearningProgram Endpoints
  // =========================================================================

  @Get('programs')
  @ApiOperation({ summary: 'Daftar program pembelajaran aktif (publik)' })
  @ApiResponse({ status: 200, description: 'Daftar program pembelajaran' })
  getPrograms(
    @Query('page') page = '1',
    @Query('limit') limit = '20',
  ) {
    return this.tryoutService.getPrograms(+page, +limit);
  }

  @Post('programs')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Membuat program pembelajaran baru (Admin)' })
  @ApiResponse({ status: 201, description: 'Program berhasil dibuat' })
  createProgram(@Body() dto: CreateProgramDto) {
    return this.tryoutService.createProgram(dto);
  }

  @Patch('programs/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Memperbarui program pembelajaran (Admin)' })
  @ApiResponse({ status: 200, description: 'Program berhasil diperbarui' })
  updateProgram(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateProgramDto,
  ) {
    return this.tryoutService.updateProgram(id, dto);
  }

  // =========================================================================
  // TryoutPackage Endpoints
  // =========================================================================

  @Get('packages')
  @ApiOperation({ summary: 'Daftar katalog paket tryout dengan filter' })
  @ApiResponse({ status: 200, description: 'Daftar paket tryout' })
  getPackages(@Query() query: QueryPackageDto) {
    return this.tryoutService.getPackages(query);
  }

  @Get('packages/:id')
  @ApiOperation({ summary: 'Detail paket tryout beserta daftar subtes' })
  @ApiResponse({ status: 200, description: 'Detail paket tryout' })
  getPackageDetail(@Param('id', ParseIntPipe) id: number) {
    return this.tryoutService.getPackageDetail(id);
  }

  @Post('packages')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Membuat paket tryout baru (Admin)' })
  @ApiResponse({ status: 201, description: 'Paket tryout berhasil dibuat' })
  createPackage(@Body() dto: CreatePackageDto) {
    return this.tryoutService.createPackage(dto);
  }

  @Patch('packages/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Memperbarui paket tryout (Admin)' })
  @ApiResponse({ status: 200, description: 'Paket tryout berhasil diperbarui' })
  updatePackage(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdatePackageDto,
  ) {
    return this.tryoutService.updatePackage(id, dto);
  }

  @Delete('packages/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Soft-delete paket tryout (Admin)' })
  @ApiResponse({ status: 200, description: 'Paket tryout berhasil dihapus' })
  deletePackage(@Param('id', ParseIntPipe) id: number) {
    return this.tryoutService.deletePackage(id);
  }

  @Post('packages/:packageId/start')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Memulai atau melanjutkan sesi tryout untuk paket tertentu' })
  @ApiResponse({ status: 201, description: 'Sesi tryout dimulai/dilanjutkan' })
  startAttemptFromPackage(
    @CurrentUser('id') userId: number,
    @Param('packageId', ParseIntPipe) packageId: number,
  ) {
    return this.attemptService.startAttempt(userId, packageId);
  }

  @Get('packages/:id/leaderboard')
  @ApiOperation({ summary: 'Papan peringkat tryout (skor tertinggi, lalu waktu tercepat)' })
  @ApiResponse({ status: 200, description: 'Leaderboard tryout' })
  getLeaderboard(
    @Param('id', ParseIntPipe) packageId: number,
    @Query() query: QueryLeaderboardDto,
  ) {
    return this.tryoutService.getLeaderboard(packageId, query);
  }

  // =========================================================================
  // TryoutSubtest Endpoints
  // =========================================================================

  @Post('packages/:packageId/subtests')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Menambahkan subtes baru ke paket tryout (Admin)' })
  @ApiResponse({ status: 201, description: 'Subtes berhasil dibuat' })
  createSubtest(
    @Param('packageId', ParseIntPipe) packageId: number,
    @Body() dto: CreateSubtestDto,
  ) {
    return this.tryoutService.createSubtest(packageId, dto);
  }

  @Get('packages/:packageId/subtests')
  @ApiOperation({ summary: 'Daftar subtes dalam paket tryout urut orderIndex' })
  @ApiResponse({ status: 200, description: 'Daftar subtes' })
  getSubtests(@Param('packageId', ParseIntPipe) packageId: number) {
    return this.tryoutService.getSubtests(packageId);
  }

  @Patch('subtests/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Memperbarui metadata subtes (Admin)' })
  @ApiResponse({ status: 200, description: 'Subtes berhasil diperbarui' })
  updateSubtest(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateSubtestDto,
  ) {
    return this.tryoutService.updateSubtest(id, dto);
  }

  @Delete('subtests/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Soft-delete subtes tryout (Admin)' })
  @ApiResponse({ status: 200, description: 'Subtes berhasil dihapus' })
  deleteSubtest(@Param('id', ParseIntPipe) id: number) {
    return this.tryoutService.deleteSubtest(id);
  }

  // =========================================================================
  // TryoutQuestion & TryoutOption Endpoints
  // =========================================================================

  @Post('subtests/:subtestId/questions')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Membuat soal beserta pilihan jawaban dalam subtes (Admin)' })
  @ApiResponse({ status: 201, description: 'Soal berhasil dibuat' })
  createQuestion(
    @Param('subtestId', ParseIntPipe) subtestId: number,
    @Body() dto: CreateQuestionDto,
  ) {
    return this.tryoutService.createQuestion(subtestId, dto);
  }

  @Get('subtests/:subtestId/questions')
  @ApiOperation({ summary: 'Daftar soal dan opsi dalam subtes' })
  @ApiResponse({ status: 200, description: 'Daftar soal subtes' })
  getQuestions(@Param('subtestId', ParseIntPipe) subtestId: number) {
    return this.tryoutService.getQuestionsBySubtest(subtestId);
  }

  @Patch('questions/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Memperbarui soal, pembahasan, atau bobot kesulitan (Admin)' })
  @ApiResponse({ status: 200, description: 'Soal berhasil diperbarui' })
  updateQuestion(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateQuestionDto,
  ) {
    return this.tryoutService.updateQuestion(id, dto);
  }

  @Delete('questions/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Soft-delete soal tryout (Admin)' })
  @ApiResponse({ status: 200, description: 'Soal berhasil dihapus' })
  deleteQuestion(@Param('id', ParseIntPipe) id: number) {
    return this.tryoutService.deleteQuestion(id);
  }

  @Patch('options/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Memperbarui opsi pilihan jawaban (Admin)' })
  @ApiResponse({ status: 200, description: 'Opsi berhasil diperbarui' })
  updateOption(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateOptionDto,
  ) {
    return this.tryoutService.updateOption(id, dto);
  }
}
