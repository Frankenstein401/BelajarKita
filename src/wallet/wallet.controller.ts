import {
  Controller,
  Get,
  Post,
  Body,
  Query,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { WalletService } from './wallet.service.js';
import { TopUpWalletDto } from './dto/topup-wallet.dto.js';
import { LockCoinDto } from './dto/lock-coin.dto.js';
import { UnlockCoinDto } from './dto/unlock-coin.dto.js';
import { TransferLockedCoinDto } from './dto/transfer-locked-coin.dto.js';
import { QueryTransactionDto } from './dto/query-transaction.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { CurrentUser } from '../auth/decorators/current-user.decorator.js';
import { CoinTransactionType } from '../generated/prisma/enums.js';

@ApiTags('Wallet & Coin')
@Controller('wallet')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class WalletController {
  constructor(private readonly walletService: WalletService) {}

  @Get('me')
  @ApiOperation({ summary: 'Mendapatkan informasi dompet pengguna saat ini' })
  @ApiResponse({ status: 200, description: 'Informasi dompet koin pengguna' })
  getMyWallet(@CurrentUser('id') userId: number) {
    return this.walletService.getWallet(userId);
  }

  @Post('topup')
  @ApiOperation({ summary: 'Top up saldo koin pengguna' })
  @ApiResponse({ status: 201, description: 'Saldo koin berhasil ditambahkan' })
  @ApiResponse({ status: 400, description: 'Jumlah koin tidak valid' })
  topUp(
    @CurrentUser('id') userId: number,
    @Body() dto: TopUpWalletDto,
  ) {
    return this.walletService.creditBalance(
      userId,
      dto.amount,
      CoinTransactionType.TOPUP,
      dto.description || 'Top up saldo koin',
    );
  }

  @Post('lock')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Kunci sejumlah koin ke saldo terkunci (escrow)' })
  @ApiResponse({ status: 200, description: 'Koin berhasil dikunci' })
  @ApiResponse({ status: 400, description: 'Saldo koin tidak mencukupi untuk dikunci' })
  lockCoin(
    @CurrentUser('id') userId: number,
    @Body() dto: LockCoinDto,
  ) {
    return this.walletService.lockCoin(userId, dto.amount);
  }

  @Post('unlock')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Buka koin dari saldo terkunci kembali ke saldo utama' })
  @ApiResponse({ status: 200, description: 'Koin berhasil dibuka' })
  @ApiResponse({ status: 400, description: 'Saldo terkunci tidak mencukupi untuk dibuka' })
  unlockCoin(
    @CurrentUser('id') userId: number,
    @Body() dto: UnlockCoinDto,
  ) {
    return this.walletService.unlockCoin(userId, dto.amount);
  }

  @Post('transfer-locked')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Transfer koin dari saldo terkunci ke dompet tujuan' })
  @ApiResponse({ status: 200, description: 'Koin terkunci berhasil ditransfer' })
  @ApiResponse({ status: 400, description: 'Transfer gagal karena saldo tidak cukup atau target tidak valid' })
  transferLockedCoin(
    @CurrentUser('id') userId: number,
    @Body() dto: TransferLockedCoinDto,
  ) {
    return this.walletService.transferLockedCoin(
      userId,
      dto.targetWalletUuid,
      dto.amount,
      dto.description,
    );
  }

  @Get('transactions')
  @ApiOperation({ summary: 'Mendapatkan riwayat mutasi/transaksi koin dompet' })
  @ApiResponse({ status: 200, description: 'Daftar riwayat transaksi koin' })
  getTransactions(
    @CurrentUser('id') userId: number,
    @Query() query: QueryTransactionDto,
  ) {
    return this.walletService.getTransactionHistory(userId, query);
  }
}
