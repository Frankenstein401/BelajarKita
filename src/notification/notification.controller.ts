import {
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Query,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { NotificationService } from './notification.service.js';
import { QueryNotificationDto } from './dto/query-notification.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { CurrentUser } from '../auth/decorators/current-user.decorator.js';

@ApiTags('Notifications')
@Controller('notifications')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class NotificationController {
  constructor(private readonly notificationService: NotificationService) {}

  @Get()
  @ApiOperation({
    summary: 'Mendapatkan daftar notifikasi pengguna yang sedang login',
  })
  @ApiResponse({
    status: 200,
    description: 'Daftar notifikasi dengan pagination',
  })
  @ApiResponse({
    status: 400,
    description: 'Parameter query pagination atau filter tidak valid',
  })
  @ApiResponse({
    status: 401,
    description: 'Token autentikasi tidak valid atau tidak ditemukan',
  })
  getNotifications(
    @CurrentUser('id') userId: number,
    @Query() query: QueryNotificationDto,
  ) {
    return this.notificationService.getNotifications(userId, query);
  }

  // Static routes placed before parameterized :id routes
  @Get('unread-count')
  @ApiOperation({
    summary: 'Mendapatkan jumlah notifikasi yang belum dibaca',
  })
  @ApiResponse({
    status: 200,
    description: 'Jumlah notifikasi yang belum dibaca',
  })
  @ApiResponse({
    status: 401,
    description: 'Token autentikasi tidak valid atau tidak ditemukan',
  })
  getUnreadCount(@CurrentUser('id') userId: number) {
    return this.notificationService.getUnreadCount(userId);
  }

  @Patch('read-all')
  @ApiOperation({
    summary: 'Menandai seluruh notifikasi pengguna sebagai sudah dibaca',
  })
  @ApiResponse({
    status: 200,
    description: 'Semua notifikasi berhasil ditandai telah dibaca',
  })
  @ApiResponse({
    status: 401,
    description: 'Token autentikasi tidak valid atau tidak ditemukan',
  })
  markAllAsRead(@CurrentUser('id') userId: number) {
    return this.notificationService.markAllAsRead(userId);
  }

  @Patch(':id/read')
  @ApiOperation({
    summary: 'Menandai satu notifikasi sebagai sudah dibaca',
  })
  @ApiResponse({
    status: 200,
    description: 'Notifikasi berhasil ditandai telah dibaca',
  })
  @ApiResponse({
    status: 400,
    description: 'ID notifikasi harus berupa bilangan bulat',
  })
  @ApiResponse({
    status: 401,
    description: 'Token autentikasi tidak valid atau tidak ditemukan',
  })
  @ApiResponse({
    status: 403,
    description: 'Anda tidak memiliki akses ke notifikasi ini',
  })
  @ApiResponse({
    status: 404,
    description: 'Notifikasi tidak ditemukan',
  })
  markAsRead(
    @CurrentUser('id') userId: number,
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.notificationService.markAsRead(userId, id);
  }
}
