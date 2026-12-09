import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsOptional, IsString, Max, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class TransferLockedCoinDto {
  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000', description: 'UUID dompet tujuan' })
  @IsString()
  @IsNotEmpty()
  targetWalletUuid: string;

  @ApiProperty({
    example: 100,
    description: 'Jumlah koin terkunci yang ditransfer',
    minimum: 1,
    maximum: 2147483647,
  })
  @IsInt()
  @Min(1)
  @Max(2147483647)
  @Type(() => Number)
  amount: number;

  @ApiProperty({ example: 'Hadiah / transfer koin tryout', description: 'Keterangan transfer', required: false })
  @IsString()
  @IsOptional()
  description?: string;
}
