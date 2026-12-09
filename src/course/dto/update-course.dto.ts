import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsOptional, IsString, MaxLength, Matches } from 'class-validator';

export class UpdateCourseDto {
  @ApiProperty({ example: 'Pemrograman Go Modern 2026 Edition', description: 'Judul kursus', required: false })
  @IsString()
  @IsOptional()
  @MaxLength(255)
  title?: string;

  @ApiProperty({
    example: 'pemrograman-go-modern-2026',
    description: 'Slug kursus baru',
    required: false,
  })
  @IsString()
  @IsOptional()
  @MaxLength(255)
  @Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, {
    message: 'Slug harus berformat kebab-case valid',
  })
  slug?: string;

  @ApiProperty({ example: 'Deskripsi kursus yang diperbarui', description: 'Deskripsi kursus', required: false })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ example: 'Backend', description: 'Kategori kursus', required: false })
  @IsString()
  @IsOptional()
  @MaxLength(100)
  category?: string;

  @ApiProperty({ example: 'ADVANCED', description: 'Tingkat kesulitan', required: false })
  @IsString()
  @IsOptional()
  @MaxLength(50)
  level?: string;

  @ApiProperty({ example: false, description: 'Apakah kursus gratis diakses', required: false })
  @IsBoolean()
  @IsOptional()
  isFree?: boolean;

  @ApiProperty({ example: 'https://cdn.example.com/golang-adv.png', description: 'URL thumbnail cover', required: false })
  @IsString()
  @IsOptional()
  thumbnailUrl?: string;
}
