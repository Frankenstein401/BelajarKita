import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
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
import { DiscussionService } from './discussion.service.js';
import { CreateDiscussionDto } from './dto/create-discussion.dto.js';
import { CreateReplyDto } from './dto/create-reply.dto.js';
import { QueryDiscussionDto } from './dto/query-discussion.dto.js';

@ApiTags('Discussion Q&A')
@Controller('discussions')
export class DiscussionController {
  constructor(private readonly discussionService: DiscussionService) {}

  @Get()
  @ApiOperation({
    summary: 'Mendapatkan daftar thread diskusi dengan filter dan pagination',
  })
  @ApiResponse({
    status: 200,
    description: 'Daftar diskusi beserta metadata pagination',
  })
  @ApiResponse({
    status: 400,
    description: 'Parameter query filter atau pagination tidak valid',
  })
  findAll(@Query() query: QueryDiscussionDto) {
    return this.discussionService.findAll(query);
  }

  // Specific static/nested routes placed before parameterized :id routes
  @Post('replies/:replyId/vote')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Memberikan atau membatalkan upvote pada balasan diskusi',
  })
  @ApiResponse({
    status: 200,
    description: 'Status vote dan jumlah upvote terbaru berhasil diperbarui',
  })
  @ApiResponse({
    status: 400,
    description:
      'ID balasan tidak valid atau mencoba melakukan vote pada balasan sendiri',
  })
  @ApiResponse({
    status: 401,
    description: 'Token autentikasi tidak valid atau tidak ditemukan',
  })
  @ApiResponse({
    status: 404,
    description: 'Balasan diskusi tidak ditemukan',
  })
  toggleVote(
    @CurrentUser('id') userId: number,
    @Param('replyId', ParseIntPipe) replyId: number,
  ) {
    return this.discussionService.toggleVote(userId, replyId);
  }

  @Get(':id')
  @ApiOperation({
    summary:
      'Mendapatkan detail thread diskusi, menaikkan viewCount, dan memuat balasan bertingkat',
  })
  @ApiResponse({
    status: 200,
    description: 'Detail thread diskusi beserta pohon balasan',
  })
  @ApiResponse({
    status: 400,
    description: 'ID diskusi harus berupa bilangan bulat',
  })
  @ApiResponse({
    status: 404,
    description: 'Diskusi tidak ditemukan',
  })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.discussionService.findOne(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({
    summary:
      'Membuat thread diskusi baru (opsional menautkan soal/materi dan mengunci koin bounty)',
  })
  @ApiResponse({
    status: 201,
    description: 'Thread diskusi berhasil dibuat',
  })
  @ApiResponse({
    status: 400,
    description:
      'Data diskusi tidak valid, kategori tidak konsisten, atau saldo koin tidak mencukupi',
  })
  @ApiResponse({
    status: 401,
    description: 'Token autentikasi tidak valid atau tidak ditemukan',
  })
  @ApiResponse({
    status: 404,
    description: 'Soal tryout atau materi pelajaran yang ditautkan tidak ditemukan',
  })
  create(
    @CurrentUser('id') userId: number,
    @Body() dto: CreateDiscussionDto,
  ) {
    return this.discussionService.create(userId, dto);
  }

  @Post(':id/replies')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({
    summary:
      'Menambahkan balasan pada thread diskusi dan mengirim notifikasi ke pemilik diskusi',
  })
  @ApiResponse({
    status: 201,
    description: 'Balasan diskusi berhasil dibuat',
  })
  @ApiResponse({
    status: 400,
    description: 'Data balasan tidak valid atau balasan induk beda diskusi',
  })
  @ApiResponse({
    status: 401,
    description: 'Token autentikasi tidak valid atau tidak ditemukan',
  })
  @ApiResponse({
    status: 404,
    description: 'Diskusi atau balasan induk tidak ditemukan',
  })
  createReply(
    @CurrentUser('id') userId: number,
    @Param('id', ParseIntPipe) threadId: number,
    @Body() dto: CreateReplyDto,
  ) {
    return this.discussionService.createReply(userId, threadId, dto);
  }

  @Post(':id/best-answer/:replyId')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary:
      'Memilih jawaban terbaik oleh pemilik diskusi (transfer bounty +15 reputasi + notifikasi)',
  })
  @ApiResponse({
    status: 200,
    description: 'Jawaban terbaik berhasil dipilih',
  })
  @ApiResponse({
    status: 400,
    description:
      'Diskusi sudah terselesaikan, balasan beda diskusi, atau memilih balasan sendiri',
  })
  @ApiResponse({
    status: 401,
    description: 'Token autentikasi tidak valid atau tidak ditemukan',
  })
  @ApiResponse({
    status: 403,
    description: 'Hanya pemilik diskusi yang dapat memilih jawaban terbaik',
  })
  @ApiResponse({
    status: 404,
    description: 'Diskusi atau balasan diskusi tidak ditemukan',
  })
  selectBestAnswer(
    @CurrentUser('id') userId: number,
    @Param('id', ParseIntPipe) threadId: number,
    @Param('replyId', ParseIntPipe) replyId: number,
  ) {
    return this.discussionService.selectBestAnswer(userId, threadId, replyId);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({
    summary:
      'Menghapus thread diskusi (soft delete oleh pemilik atau ADMIN, membuka bounty jika belum selesai)',
  })
  @ApiResponse({
    status: 200,
    description: 'Diskusi berhasil dihapus',
  })
  @ApiResponse({
    status: 400,
    description: 'ID diskusi harus berupa bilangan bulat',
  })
  @ApiResponse({
    status: 401,
    description: 'Token autentikasi tidak valid atau tidak ditemukan',
  })
  @ApiResponse({
    status: 403,
    description: 'Anda tidak memiliki akses untuk menghapus diskusi ini',
  })
  @ApiResponse({
    status: 404,
    description: 'Diskusi tidak ditemukan',
  })
  remove(
    @CurrentUser() user: AuthenticatedUser,
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.discussionService.remove(user, id);
  }
}
