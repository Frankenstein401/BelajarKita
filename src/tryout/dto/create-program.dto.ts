import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateProgramDto {
  @ApiProperty({ example: 'UTBK-SNBT 2026', description: 'Nama program belajar' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    example: 'utbk-snbt-2026',
    description: 'Slug unik program (opsional, auto-generate dari nama jika kosong)',
    required: false,
  })
  @IsString()
  @IsOptional()
  slug?: string;

  @ApiProperty({
    example: 'Persiapan Masuk PTN Jalur SNBT',
    description: 'Deskripsi program belajar',
    required: false,
  })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ example: true, description: 'Status aktif program', required: false })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}
