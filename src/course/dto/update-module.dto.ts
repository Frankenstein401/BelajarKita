import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsOptional, IsString, MaxLength, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class UpdateModuleDto {
  @ApiProperty({ example: 'Modul 1: Sintaks & Ekspresi Dasar', description: 'Judul modul', required: false })
  @IsString()
  @IsNotEmpty()
  @IsOptional()
  @MaxLength(255)
  title?: string;

  @ApiProperty({ example: 1, description: 'Urutan indeks modul', required: false })
  @IsInt()
  @Min(0)
  @IsOptional()
  @Type(() => Number)
  orderIndex?: number;
}
