import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import { IsBoolean, IsInt, IsOptional, IsPositive, IsString, Min } from 'class-validator';

export class QueryPackageDto {
  @ApiPropertyOptional({ example: 1, description: 'Filter berdasarkan ID program' })
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  @IsOptional()
  programId?: number;

  @ApiPropertyOptional({ example: 'utbk-snbt-2026', description: 'Filter berdasarkan slug program' })
  @IsString()
  @IsOptional()
  programSlug?: string;

  @ApiPropertyOptional({ example: true, description: 'Filter paket gratis/berbayar' })
  @Transform(({ value }) => {
    if (value === 'true' || value === true) return true;
    if (value === 'false' || value === false) return false;
    return value;
  })
  @IsBoolean()
  @IsOptional()
  isFree?: boolean;

  @ApiPropertyOptional({ example: true, description: 'Filter status aktif' })
  @Transform(({ value }) => {
    if (value === 'true' || value === true) return true;
    if (value === 'false' || value === false) return false;
    return value;
  })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;

  @ApiPropertyOptional({ example: 1, description: 'Halaman' })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @IsOptional()
  page?: number = 1;

  @ApiPropertyOptional({ example: 20, description: 'Jumlah item per halaman' })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @IsOptional()
  limit?: number = 20;
}
