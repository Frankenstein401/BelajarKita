import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import {
  CurrentUser,
  type AuthenticatedUser,
} from '../auth/decorators/current-user.decorator.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { ChatGateway } from './chat.gateway.js';
import { ChatService } from './chat.service.js';
import { QueryChatMessagesDto } from './dto/query-chat-messages.dto.js';
import { SendChatMessageDto } from './dto/send-chat-message.dto.js';

@ApiTags('Global Chat')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('chat')
export class ChatController {
  constructor(
    private readonly chatService: ChatService,
    private readonly chatGateway: ChatGateway,
  ) {}

  @Get('messages')
  @ApiOperation({
    summary: 'Mendapatkan riwayat pesan chat per room (cursor pagination)',
  })
  @ApiResponse({
    status: 200,
    description: 'Daftar pesan chat beserta status hasMore',
  })
  @ApiResponse({ status: 400, description: 'Parameter query tidak valid' })
  @ApiResponse({ status: 401, description: 'Token autentikasi tidak valid' })
  getMessages(@Query() query: QueryChatMessagesDto) {
    return this.chatService.getMessages(query);
  }

  @Post('messages')
  @ApiOperation({
    summary: 'Mengirim pesan chat baru ke room (REST + broadcast WebSocket)',
  })
  @ApiResponse({ status: 201, description: 'Pesan chat berhasil dikirim' })
  @ApiResponse({ status: 400, description: 'Data pesan tidak valid' })
  @ApiResponse({ status: 401, description: 'Token autentikasi tidak valid' })
  @ApiResponse({
    status: 404,
    description: 'Pesan yang dibalas tidak ditemukan',
  })
  async sendMessage(
    @CurrentUser('id') userId: number,
    @Body() dto: SendChatMessageDto,
  ) {
    const created = await this.chatService.createMessage(userId, dto);
    this.chatGateway.emitNewMessage(created.room, created);
    return created;
  }

  @Delete('messages/:id')
  @ApiOperation({
    summary:
      'Menghapus pesan chat (soft delete oleh pengirim atau ADMIN + broadcast WebSocket)',
  })
  @ApiResponse({ status: 200, description: 'Pesan chat berhasil dihapus' })
  @ApiResponse({ status: 400, description: 'ID pesan tidak valid' })
  @ApiResponse({ status: 401, description: 'Token autentikasi tidak valid' })
  @ApiResponse({
    status: 403,
    description: 'Anda tidak memiliki akses untuk menghapus pesan ini',
  })
  @ApiResponse({ status: 404, description: 'Pesan chat tidak ditemukan' })
  async deleteMessage(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    const deleted = await this.chatService.deleteMessage(id, user);
    this.chatGateway.emitMessageDeleted(deleted.room, deleted);
    return {
      message: 'Pesan chat berhasil dihapus',
      ...deleted,
    };
  }
}
