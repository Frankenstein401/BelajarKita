import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsNotEmpty, IsOptional, IsString, MaxLength, Matches } from 'class-validator';

export class CreateCourseDto {
  @ApiProperty({ example: 'Pemrograman Go Modern', description: 'Judul kursus' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  title: string;

  @ApiProperty({
    example: 'pemrograman-go-modern',
    description: 'Slug kustom (opsional, otomatis dibuat jika kosong)',
    required: false,
  })
  @IsString()
  @IsOptional()
  @MaxLength(255)
  @Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, {
    message: 'Slug harus berformat kebab-case valid (hanya huruf kecil, angka, dan tanda hubung)',
  })
  slug?: string;

  @ApiProperty({ example: 'Belajar concurrency dan microservices dengan Go', description: 'Deskripsi kursus' })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({ example: 'Backend', description: 'Kategori kursus' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  category: string;

  @ApiProperty({ example: 'INTERMEDIATE', description: 'Tingkat kesulitan (BEGINNER, INTERMEDIATE, ADVANCED)' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  level: string;

  @ApiProperty({ example: true, description: 'Apakah kursus gratis diakses', required: false, default: true })
  @IsBoolean()
  @IsOptional()
  isFree?: boolean;

  @ApiProperty({ example: 'https://cdn.example.com/golang.png', description: 'URL thumbnail cover kursus', required: false })
  @IsString()
  @IsOptional()
  thumbnailUrl?: string;
}
