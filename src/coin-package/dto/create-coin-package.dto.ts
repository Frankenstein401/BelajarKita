import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsInt, IsNotEmpty, IsOptional, IsString, MaxLength, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateCoinPackageDto {
  @ApiProperty({ example: 'Starter 100 Koin', description: 'Nama paket koin' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  packageName: string;

  @ApiProperty({ example: 100, description: 'Jumlah koin yang didapatkan' })
  @IsInt()
  @Min(1)
  @Type(() => Number)
  coinAmount: number;

  @ApiProperty({ example: 25000, description: 'Harga paket dalam IDR (Rupiah)' })
  @IsInt()
  @Min(0)
  @Type(() => Number)
  priceIdr: number;

  @ApiProperty({ example: true, description: 'Status keaktifan paket', required: false, default: true })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}
