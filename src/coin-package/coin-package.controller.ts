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
import { CoinPackageService } from './coin-package.service.js';
import { CreateCoinPackageDto } from './dto/create-coin-package.dto.js';
import { UpdateCoinPackageDto } from './dto/update-coin-package.dto.js';
import { QueryCoinPackageDto } from './dto/query-coin-package.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { Role } from '../generated/prisma/enums.js';

@ApiTags('Coin Package')
@Controller('coin-packages')
export class CoinPackageController {
  constructor(private readonly coinPackageService: CoinPackageService) {}

  @Get()
  @ApiOperation({ summary: 'Daftar katalog paket koin aktif untuk publik' })
  @ApiResponse({ status: 200, description: 'Daftar paket koin aktif' })
  findAllActive(@Query() query: QueryCoinPackageDto) {
    return this.coinPackageService.findAllActive(query);
  }

  @Get('admin')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Daftar seluruh paket koin untuk admin (termasuk pagination & filter)' })
  @ApiResponse({ status: 200, description: 'Daftar paket koin untuk admin' })
  findAllAdmin(@Query() query: QueryCoinPackageDto) {
    return this.coinPackageService.findAllAdmin(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Detail paket koin berdasarkan ID' })
  @ApiResponse({ status: 200, description: 'Detail paket koin' })
  @ApiResponse({ status: 404, description: 'Paket koin tidak ditemukan' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.coinPackageService.findOne(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Membuat paket koin baru (Admin)' })
  @ApiResponse({ status: 201, description: 'Paket koin berhasil dibuat' })
  create(@Body() dto: CreateCoinPackageDto) {
    return this.coinPackageService.create(dto);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Memperbarui paket koin (Admin)' })
  @ApiResponse({ status: 200, description: 'Paket koin berhasil diperbarui' })
  @ApiResponse({ status: 404, description: 'Paket koin tidak ditemukan' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateCoinPackageDto,
  ) {
    return this.coinPackageService.update(id, dto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Menghapus (soft delete) paket koin (Admin)' })
  @ApiResponse({ status: 200, description: 'Paket koin berhasil dihapus' })
  @ApiResponse({ status: 404, description: 'Paket koin tidak ditemukan' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.coinPackageService.remove(id);
  }
}
