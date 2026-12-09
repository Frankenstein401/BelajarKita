import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsInt, IsOptional, IsString, MaxLength, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class UpdateCoinPackageDto {
  @ApiProperty({ example: 'Pro 250 Koin', description: 'Nama paket koin', required: false })
  @IsString()
  @IsOptional()
  @MaxLength(100)
  packageName?: string;

  @ApiProperty({ example: 250, description: 'Jumlah koin yang didapatkan', required: false })
  @IsInt()
  @Min(1)
  @IsOptional()
  @Type(() => Number)
  coinAmount?: number;

  @ApiProperty({ example: 50000, description: 'Harga paket dalam IDR (Rupiah)', required: false })
  @IsInt()
  @Min(0)
  @IsOptional()
  @Type(() => Number)
  priceIdr?: number;

  @ApiProperty({ example: true, description: 'Status keaktifan paket', required: false })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}
