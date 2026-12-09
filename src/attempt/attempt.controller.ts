import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  UseGuards,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { AttemptService } from './attempt.service.js';
import { StartAttemptDto } from './dto/start-attempt.dto.js';
import { SaveAnswerDto } from './dto/save-answer.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { CurrentUser } from '../auth/decorators/current-user.decorator.js';

@ApiTags('Tryout Attempts')
@Controller('attempts')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class AttemptController {
  constructor(private readonly attemptService: AttemptService) {}

  @Post('start')
  @ApiOperation({ summary: 'Memulai atau melanjutkan sesi tryout (idempotent)' })
  @ApiResponse({ status: 201, description: 'Sesi attempt tryout aktif' })
  startAttempt(
    @CurrentUser('id') userId: number,
    @Body() dto: StartAttemptDto,
  ) {
    return this.attemptService.startAttempt(userId, dto.packageId);
  }

  // NOTE: /attempts/my-attempts MUST precede /attempts/:id to avoid route collision
  @Get('my-attempts')
  @ApiOperation({ summary: 'Riwayat attempt tryout milik kandidat yang sedang login' })
  @ApiResponse({ status: 200, description: 'Daftar riwayat attempt' })
  getMyAttempts(
    @CurrentUser('id') userId: number,
    @Query('page') page = '1',
    @Query('limit') limit = '20',
  ) {
    return this.attemptService.getMyAttempts(userId, +page, +limit);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Detail attempt beserta sisa waktu pengerjaan' })
  @ApiResponse({ status: 200, description: 'Detail attempt' })
  getAttemptDetail(
    @CurrentUser('id') userId: number,
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.attemptService.getAttemptDetail(userId, id);
  }

  @Get(':id/exam')
  @ApiOperation({ summary: 'Lembar soal ujian (tanpa kunci jawaban & pembahasan)' })
  @ApiResponse({ status: 200, description: 'Daftar subtes dan soal ter-sanitasi' })
  getAttemptExam(
    @CurrentUser('id') userId: number,
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.attemptService.getAttemptExam(userId, id);
  }

  @Post(':id/answers')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Menyimpan jawaban soal dan status ragu-ragu secara real-time' })
  @ApiResponse({ status: 200, description: 'Jawaban berhasil disimpan' })
  saveAnswer(
    @CurrentUser('id') userId: number,
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: SaveAnswerDto,
  ) {
    return this.attemptService.saveAnswer(userId, id, dto);
  }

  @Get(':id/answers')
  @ApiOperation({ summary: 'Mengambil seluruh jawaban tersimpan pada sesi attempt' })
  @ApiResponse({ status: 200, description: 'Daftar jawaban tersimpan' })
  getAnswers(
    @CurrentUser('id') userId: number,
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.attemptService.getAnswers(userId, id);
  }

  @Post(':id/submit')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Submit attempt dan hitung skor berbobot secara atomik' })
  @ApiResponse({ status: 200, description: 'Attempt berhasil disubmit dan dievaluasi' })
  submitAttempt(
    @CurrentUser('id') userId: number,
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.attemptService.submitAttempt(userId, id);
  }

  @Get(':id/review')
  @ApiOperation({ summary: 'Review jawaban, kunci, dan pembahasan setelah submit' })
  @ApiResponse({ status: 200, description: 'Detail review attempt' })
  getReview(
    @CurrentUser('id') userId: number,
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.attemptService.getReview(userId, id);
  }
}
