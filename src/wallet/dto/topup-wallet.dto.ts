import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsOptional, IsString, Max, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class TopUpWalletDto {
  @ApiProperty({
    example: 100,
    description: 'Jumlah koin yang ditambahkan',
    minimum: 1,
    maximum: 2147483647,
  })
  @IsInt()
  @Min(1)
  @Max(2147483647)
  @Type(() => Number)
  amount: number;

  @ApiProperty({ example: 'Top up koin via manual/payment', description: 'Keterangan transaksi', required: false })
  @IsString()
  @IsOptional()
  description?: string;
}
