import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsInt, IsOptional, Min } from 'class-validator';
import { Type } from 'class-transformer';
import { CoinTransactionType } from '../../generated/prisma/enums.js';

export class QueryTransactionDto {
  @ApiProperty({ description: 'Nomor halaman pagination', required: false, default: 1 })
  @IsInt()
  @Min(1)
  @IsOptional()
  @Type(() => Number)
  page?: number = 1;

  @ApiProperty({ description: 'Jumlah item per halaman', required: false, default: 10 })
  @IsInt()
  @Min(1)
  @IsOptional()
  @Type(() => Number)
  limit?: number = 10;

  @ApiProperty({
    enum: CoinTransactionType,
    description: 'Filter berdasarkan jenis transaksi koin',
    required: false,
  })
  @IsEnum(CoinTransactionType)
  @IsOptional()
  type?: CoinTransactionType;
}
