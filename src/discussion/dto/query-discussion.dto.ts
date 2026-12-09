import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  IsBoolean,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  Max,
  Min,
} from 'class-validator';
import { DiscussionCategory } from '../../generated/prisma/enums.js';

function transformOptionalInt(value: unknown, defaultValue?: number): unknown {
  if (value === undefined || value === null) {
    return defaultValue;
  }

  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (trimmed.length === 0) {
      return defaultValue;
    }
    return Number(trimmed);
  }

  return value;
}

function transformOptionalBoolean(value: unknown): unknown {
  if (value === undefined || value === null) {
    return undefined;
  }

  if (typeof value === 'boolean') {
    return value;
  }

  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (trimmed.length === 0) {
      return undefined;
    }
    if (trimmed === 'true') {
      return true;
    }
    if (trimmed === 'false') {
      return false;
    }
    return value;
  }

  return value;
}

function transformOptionalTrimmedString(value: unknown): unknown {
  if (value === undefined || value === null) {
    return undefined;
  }

  if (typeof value === 'string') {
    const trimmed = value.trim();
    return trimmed.length === 0 ? undefined : trimmed;
  }

  return value;
}

export class QueryDiscussionDto {
  @ApiPropertyOptional({
    enum: DiscussionCategory,
    example: DiscussionCategory.GENERAL,
    description: 'Filter berdasarkan kategori diskusi',
  })
  @IsOptional()
  @Transform(({ value }) => transformOptionalTrimmedString(value))
  @IsEnum(DiscussionCategory)
  category?: DiscussionCategory;

  @ApiPropertyOptional({
    type: Number,
    example: 1,
    minimum: 1,
    maximum: 2147483647,
    description: 'Filter berdasarkan ID soal tryout',
  })
  @IsOptional()
  @Transform(({ value }) => transformOptionalInt(value, undefined))
  @IsInt()
  @Min(1)
  @Max(2147483647)
  tryoutQuestionId?: number;

  @ApiPropertyOptional({
    type: Number,
    example: 1,
    minimum: 1,
    maximum: 2147483647,
    description: 'Filter berdasarkan ID materi pelajaran',
  })
  @IsOptional()
  @Transform(({ value }) => transformOptionalInt(value, undefined))
  @IsInt()
  @Min(1)
  @Max(2147483647)
  lessonId?: number;

  @ApiPropertyOptional({
    type: String,
    example: 'integral',
    description: 'Kata kunci pencarian pada judul atau konten diskusi',
  })
  @IsOptional()
  @Transform(({ value }) => transformOptionalTrimmedString(value))
  @IsString()
  search?: string;

  @ApiPropertyOptional({
    type: Boolean,
    example: false,
    description: 'Filter status diskusi (true = terselesaikan, false = belum)',
  })
  @IsOptional()
  @Transform(({ value }) => transformOptionalBoolean(value))
  @IsBoolean()
  isResolved?: boolean;

  @ApiPropertyOptional({
    type: Number,
    default: 1,
    minimum: 1,
    maximum: 1000000,
    example: 1,
    description: 'Nomor halaman pagination',
  })
  @IsOptional()
  @Transform(({ value }) => transformOptionalInt(value, 1))
  @IsInt()
  @Min(1)
  @Max(1000000)
  page?: number = 1;

  @ApiPropertyOptional({
    type: Number,
    default: 20,
    minimum: 1,
    maximum: 100,
    example: 20,
    description: 'Jumlah item per halaman (maksimal 100)',
  })
  @IsOptional()
  @Transform(({ value }) => transformOptionalInt(value, 20))
  @IsInt()
  @Min(1)
  @Max(2147483647)
  limit?: number = 20;
}
