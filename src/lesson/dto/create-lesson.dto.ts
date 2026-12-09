import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsOptional, IsInt, Min, IsBoolean } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateLessonDto {
  @ApiProperty({ example: 'Lesson 1: Intro to Variables', description: 'Judul materi pelajaran' })
  @IsString()
  @IsNotEmpty({ message: 'Title is required' })
  title: string;

  @ApiPropertyOptional({ example: 'lesson-1-intro-to-variables', description: 'Slug materi pelajaran' })
  @IsOptional()
  @IsString()
  slug?: string;

  @ApiPropertyOptional({ example: 10, description: 'Estimasi waktu baca (menit)', default: 0 })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Type(() => Number)
  estimatedReadMinutes?: number;

  @ApiPropertyOptional({ example: 0, description: 'Urutan lesson dalam module', default: 0 })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Type(() => Number)
  orderIndex?: number;

  @ApiPropertyOptional({ example: true, description: 'Akses preview gratis', default: true })
  @IsOptional()
  @IsBoolean()
  isPreviewFree?: boolean;
}
