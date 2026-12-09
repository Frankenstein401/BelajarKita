import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  UseGuards,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { LessonService } from './lesson.service.js';
import { CreateLessonDto } from './dto/create-lesson.dto.js';
import { UpdateLessonDto } from './dto/update-lesson.dto.js';
import { CreateBlockDto } from './dto/create-block.dto.js';
import { UpdateBlockDto } from './dto/update-block.dto.js';
import { ReorderBlocksDto } from './dto/reorder-blocks.dto.js';
import { TrackProgressDto } from './dto/track-progress.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { CurrentUser } from '../auth/decorators/current-user.decorator.js';
import { Role } from '../generated/prisma/enums.js';

@ApiTags('Lesson & Learning')
@Controller()
export class LessonController {
  constructor(private readonly lessonService: LessonService) {}

  // ==========================================
  // Lesson Material Endpoints
  // ==========================================

  @Post('modules/:moduleId/lessons')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Membuat lesson material di bawah module tertentu (Admin)' })
  @ApiResponse({ status: 201, description: 'Lesson berhasil dibuat' })
  createLesson(
    @Param('moduleId', ParseIntPipe) moduleId: number,
    @Body() dto: CreateLessonDto,
  ) {
    return this.lessonService.createLesson(moduleId, dto);
  }

  @Get('lessons/:id')
  @ApiOperation({ summary: 'Mendapatkan detail lesson dan daftar blok kontennya' })
  @ApiResponse({ status: 200, description: 'Detail lesson beserta blocks' })
  getLesson(@Param('id', ParseIntPipe) id: number) {
    return this.lessonService.findOne(id);
  }

  @Patch('lessons/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Mengubah metadata lesson (Admin)' })
  @ApiResponse({ status: 200, description: 'Lesson berhasil diupdate' })
  updateLesson(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateLessonDto,
  ) {
    return this.lessonService.updateLesson(id, dto);
  }

  @Delete('lessons/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Soft-delete lesson (Admin)' })
  @ApiResponse({ status: 200, description: 'Lesson berhasil dihapus secara soft-delete' })
  deleteLesson(@Param('id', ParseIntPipe) id: number) {
    return this.lessonService.deleteLesson(id);
  }

  // ==========================================
  // Content Block Endpoints
  // ==========================================

  @Post('lessons/:lessonId/blocks')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Menambahkan polymorphic content block ke lesson (Admin)' })
  @ApiResponse({ status: 201, description: 'Blok berhasil ditambahkan' })
  createBlock(
    @Param('lessonId', ParseIntPipe) lessonId: number,
    @Body() dto: CreateBlockDto,
  ) {
    return this.lessonService.createBlock(lessonId, dto);
  }

  // NOTE: reorder route MUST precede :blockId parameter route
  @Post('lessons/:lessonId/blocks/reorder')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Mengurutkan ulang urutan blok konten lesson (Admin)' })
  @ApiResponse({ status: 200, description: 'Urutan blok berhasil diperbarui' })
  reorderBlocks(
    @Param('lessonId', ParseIntPipe) lessonId: number,
    @Body() dto: ReorderBlocksDto,
  ) {
    return this.lessonService.reorderBlocks(lessonId, dto.orderedIds);
  }

  @Patch('lessons/:lessonId/blocks/:blockId')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Mengubah content block (Admin)' })
  @ApiResponse({ status: 200, description: 'Blok berhasil diupdate' })
  updateBlock(
    @Param('lessonId', ParseIntPipe) lessonId: number,
    @Param('blockId', ParseIntPipe) blockId: number,
    @Body() dto: UpdateBlockDto,
  ) {
    return this.lessonService.updateBlock(lessonId, blockId, dto);
  }

  @Delete('lessons/:lessonId/blocks/:blockId')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Menghapus content block (Admin)' })
  @ApiResponse({ status: 200, description: 'Blok berhasil dihapus' })
  deleteBlock(
    @Param('lessonId', ParseIntPipe) lessonId: number,
    @Param('blockId', ParseIntPipe) blockId: number,
  ) {
    return this.lessonService.deleteBlock(lessonId, blockId);
  }

  // ==========================================
  // User Lesson Progress & Completion Endpoints
  // ==========================================

  @Post('lessons/:lessonId/progress')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Memperbarui watch progress detik materi lesson' })
  @ApiResponse({ status: 200, description: 'Progress berhasil disimpan' })
  updateProgress(
    @CurrentUser('id') userId: number,
    @Param('lessonId', ParseIntPipe) lessonId: number,
    @Body() dto: TrackProgressDto,
  ) {
    return this.lessonService.updateWatchProgress(userId, lessonId, dto.lastWatchedSecond);
  }

  @Patch('lessons/:lessonId/progress')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Memperbarui watch progress detik materi lesson (PATCH)' })
  @ApiResponse({ status: 200, description: 'Progress berhasil disimpan' })
  patchProgress(
    @CurrentUser('id') userId: number,
    @Param('lessonId', ParseIntPipe) lessonId: number,
    @Body() dto: TrackProgressDto,
  ) {
    return this.lessonService.updateWatchProgress(userId, lessonId, dto.lastWatchedSecond);
  }

  @Post('lessons/:lessonId/complete')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Menandai lesson selesai dipelajari (idempotent)' })
  @ApiResponse({ status: 200, description: 'Lesson berhasil ditandai selesai' })
  markAsCompleted(
    @CurrentUser('id') userId: number,
    @Param('lessonId', ParseIntPipe) lessonId: number,
  ) {
    return this.lessonService.markAsCompleted(userId, lessonId);
  }

  @Get('courses/:courseId/progress')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Menghitung persentase penyelesaian kursus pengguna' })
  @ApiResponse({ status: 200, description: 'Statistik progress kursus' })
  getCourseProgress(
    @CurrentUser('id') userId: number,
    @Param('courseId', ParseIntPipe) courseId: number,
  ) {
    return this.lessonService.calculateCoursePercentage(userId, courseId);
  }

  @Get('courses/:courseId/my-progress')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Daftar detail progress user untuk seluruh materi dalam kursus' })
  @ApiResponse({ status: 200, description: 'Daftar progress user' })
  getUserCourseProgress(
    @CurrentUser('id') userId: number,
    @Param('courseId', ParseIntPipe) courseId: number,
  ) {
    return this.lessonService.getUserCourseProgress(userId, courseId);
  }
}
