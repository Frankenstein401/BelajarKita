import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsBoolean, IsInt, IsOptional, Max, Min } from 'class-validator';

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

export class QueryNotificationDto {
  @ApiPropertyOptional({
    type: Boolean,
    description: 'Filter hanya notifikasi yang belum dibaca',
    example: true,
  })
  @IsOptional()
  @Transform(({ value }) => transformOptionalBoolean(value))
  @IsBoolean()
  unreadOnly?: boolean;

  @ApiPropertyOptional({
    type: Number,
    description: 'Nomor halaman pagination',
    default: 1,
    minimum: 1,
    maximum: 1000000,
    example: 1,
  })
  @IsOptional()
  @Transform(({ value }) => transformOptionalInt(value, 1))
  @IsInt()
  @Min(1)
  @Max(1000000)
  page?: number = 1;

  @ApiPropertyOptional({
    type: Number,
    description: 'Jumlah item per halaman (maksimal 100)',
    default: 20,
    minimum: 1,
    maximum: 2147483647,
    example: 20,
  })
  @IsOptional()
  @Transform(({ value }) => transformOptionalInt(value, 20))
  @IsInt()
  @Min(1)
  @Max(2147483647)
  limit?: number = 20;
}
