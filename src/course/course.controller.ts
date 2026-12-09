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
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { CourseService } from './course.service.js';
import { CreateCourseDto } from './dto/create-course.dto.js';
import { UpdateCourseDto } from './dto/update-course.dto.js';
import { QueryCourseDto } from './dto/query-course.dto.js';
import { CreateModuleDto } from './dto/create-module.dto.js';
import { UpdateModuleDto } from './dto/update-module.dto.js';
import { ReorderModulesDto } from './dto/reorder-modules.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { Role } from '../generated/prisma/enums.js';

@ApiTags('Courses')
@Controller('courses')
export class CourseController {
  constructor(private readonly courseService: CourseService) {}

  @Get()
  @ApiOperation({ summary: 'Daftar katalog kursus publik dengan filter dan pagination' })
  @ApiResponse({ status: 200, description: 'Daftar kursus aktif' })
  findAll(@Query() query: QueryCourseDto) {
    return this.courseService.findAll(query);
  }

  // NOTE: /courses/id/:id MUST precede /courses/:slug to prevent route capture conflicts
  @Get('id/:id')
  @ApiOperation({ summary: 'Detail kursus berdasarkan ID integer' })
  @ApiResponse({ status: 200, description: 'Detail kursus dengan modul dan lesson' })
  @ApiResponse({ status: 404, description: 'Kursus tidak ditemukan' })
  findOneById(@Param('id', ParseIntPipe) id: number) {
    return this.courseService.findOneById(id);
  }

  @Get(':slug')
  @ApiOperation({ summary: 'Detail kursus berdasarkan slug unik' })
  @ApiResponse({ status: 200, description: 'Detail kursus dengan modul dan lesson' })
  @ApiResponse({ status: 404, description: 'Kursus tidak ditemukan' })
  findOneBySlug(@Param('slug') slug: string) {
    return this.courseService.findOneBySlug(slug);
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Membuat kursus baru (Admin)' })
  @ApiResponse({ status: 201, description: 'Kursus berhasil dibuat' })
  @ApiResponse({ status: 400, description: 'Payload tidak valid' })
  @ApiResponse({ status: 409, description: 'Slug sudah digunakan' })
  create(@Body() dto: CreateCourseDto) {
    return this.courseService.createCourse(dto);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Memperbarui data kursus (Admin)' })
  @ApiResponse({ status: 200, description: 'Kursus berhasil diperbarui' })
  @ApiResponse({ status: 404, description: 'Kursus tidak ditemukan' })
  @ApiResponse({ status: 409, description: 'Slug sudah digunakan' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateCourseDto,
  ) {
    return this.courseService.updateCourse(id, dto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Menghapus (soft delete) kursus (Admin)' })
  @ApiResponse({ status: 200, description: 'Kursus berhasil dihapus' })
  @ApiResponse({ status: 404, description: 'Kursus tidak ditemukan' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.courseService.deleteCourse(id);
  }

  // =========================================================================
  // COURSE MODULE ENDPOINTS
  // =========================================================================

  @Post(':courseId/modules')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Menambahkan modul baru pada kursus (Admin)' })
  @ApiResponse({ status: 201, description: 'Modul berhasil dibuat' })
  @ApiResponse({ status: 404, description: 'Kursus tidak ditemukan' })
  createModule(
    @Param('courseId', ParseIntPipe) courseId: number,
    @Body() dto: CreateModuleDto,
  ) {
    return this.courseService.createModule(courseId, dto);
  }

  @Get(':courseId/modules')
  @ApiOperation({ summary: 'Daftar modul aktif dalam kursus urut orderIndex' })
  @ApiResponse({ status: 200, description: 'Daftar modul' })
  @ApiResponse({ status: 404, description: 'Kursus tidak ditemukan' })
  getModules(@Param('courseId', ParseIntPipe) courseId: number) {
    return this.courseService.getModules(courseId);
  }

  // NOTE: reorder endpoint MUST precede :moduleId parameter route
  @Post(':courseId/modules/reorder')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @HttpCode(HttpStatus.OK)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Mengubah urutan modul secara atomik (Admin)' })
  @ApiResponse({ status: 200, description: 'Urutan modul berhasil diperbarui' })
  @ApiResponse({ status: 400, description: 'Daftar ID modul tidak valid atau duplikat' })
  @ApiResponse({ status: 404, description: 'Kursus tidak ditemukan' })
  reorderModules(
    @Param('courseId', ParseIntPipe) courseId: number,
    @Body() dto: ReorderModulesDto,
  ) {
    return this.courseService.reorderModules(courseId, dto);
  }

  @Patch(':courseId/modules/:moduleId')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Memperbarui judul atau urutan modul (Admin)' })
  @ApiResponse({ status: 200, description: 'Modul berhasil diperbarui' })
  @ApiResponse({ status: 404, description: 'Modul tidak ditemukan' })
  updateModule(
    @Param('courseId', ParseIntPipe) courseId: number,
    @Param('moduleId', ParseIntPipe) moduleId: number,
    @Body() dto: UpdateModuleDto,
  ) {
    return this.courseService.updateModule(courseId, moduleId, dto);
  }

  @Delete(':courseId/modules/:moduleId')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Menghapus (soft delete) modul (Admin)' })
  @ApiResponse({ status: 200, description: 'Modul berhasil dihapus' })
  @ApiResponse({ status: 404, description: 'Modul tidak ditemukan' })
  removeModule(
    @Param('courseId', ParseIntPipe) courseId: number,
    @Param('moduleId', ParseIntPipe) moduleId: number,
  ) {
    return this.courseService.deleteModule(courseId, moduleId);
  }
}
