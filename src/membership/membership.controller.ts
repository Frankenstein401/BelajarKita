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
import { MembershipService } from './membership.service.js';
import { CreateMembershipPlanDto } from './dto/create-membership-plan.dto.js';
import { UpdateMembershipPlanDto } from './dto/update-membership-plan.dto.js';
import { QueryMembershipPlanDto } from './dto/query-membership-plan.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { Role } from '../generated/prisma/enums.js';

@ApiTags('Membership Plan')
@Controller('memberships')
export class MembershipController {
  constructor(private readonly membershipService: MembershipService) {}

  @Get()
  @ApiOperation({ summary: 'Daftar paket membership aktif untuk publik' })
  @ApiResponse({ status: 200, description: 'Daftar paket membership aktif' })
  findAllActive(@Query() query: QueryMembershipPlanDto) {
    return this.membershipService.findAllActive(query);
  }

  @Get('admin')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Daftar seluruh paket membership untuk admin (termasuk pagination & filter)' })
  @ApiResponse({ status: 200, description: 'Daftar paket membership untuk admin' })
  findAllAdmin(@Query() query: QueryMembershipPlanDto) {
    return this.membershipService.findAllAdmin(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Detail paket membership berdasarkan ID' })
  @ApiResponse({ status: 200, description: 'Detail paket membership' })
  @ApiResponse({ status: 404, description: 'Paket membership tidak ditemukan' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.membershipService.findOne(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Membuat paket membership baru (Admin)' })
  @ApiResponse({ status: 201, description: 'Paket membership berhasil dibuat' })
  create(@Body() dto: CreateMembershipPlanDto) {
    return this.membershipService.create(dto);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Memperbarui paket membership (Admin)' })
  @ApiResponse({ status: 200, description: 'Paket membership berhasil diperbarui' })
  @ApiResponse({ status: 404, description: 'Paket membership tidak ditemukan' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateMembershipPlanDto,
  ) {
    return this.membershipService.update(id, dto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Menghapus (soft delete) paket membership (Admin)' })
  @ApiResponse({ status: 200, description: 'Paket membership berhasil dihapus' })
  @ApiResponse({ status: 404, description: 'Paket membership tidak ditemukan' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.membershipService.remove(id);
  }
}
