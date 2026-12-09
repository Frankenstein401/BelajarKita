import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsOptional, IsInt, Min, IsBoolean } from 'class-validator';
import { Type } from 'class-transformer';

export class UpdateLessonDto {
  @ApiPropertyOptional({ example: 'Lesson 1: Variables & Constants' })
  @IsOptional()
  @IsString()
  title?: string;

  @ApiPropertyOptional({ example: 'lesson-1-variables-and-constants' })
  @IsOptional()
  @IsString()
  slug?: string;

  @ApiPropertyOptional({ example: 15 })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Type(() => Number)
  estimatedReadMinutes?: number;

  @ApiPropertyOptional({ example: 1 })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Type(() => Number)
  orderIndex?: number;

  @ApiPropertyOptional({ example: false })
  @IsOptional()
  @IsBoolean()
  isPreviewFree?: boolean;
}
