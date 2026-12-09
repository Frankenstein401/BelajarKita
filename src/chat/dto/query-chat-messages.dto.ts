import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsInt, IsOptional, IsString, Max, MaxLength, Min } from 'class-validator';
import {
  DEFAULT_CHAT_ROOM,
  MAX_CHAT_ROOM_LENGTH,
  normalizeChatRoom,
} from '../chat.utils.js';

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

export class QueryChatMessagesDto {
  @ApiPropertyOptional({
    example: DEFAULT_CHAT_ROOM,
    default: DEFAULT_CHAT_ROOM,
    maxLength: MAX_CHAT_ROOM_LENGTH,
    description: 'Nama channel/room chat (default: GLOBAL)',
  })
  @IsOptional()
  @Transform(({ value }) => {
    if (value === undefined || value === null) {
      return DEFAULT_CHAT_ROOM;
    }
    if (typeof value === 'string') {
      return normalizeChatRoom(value);
    }
    return value;
  })
  @IsString()
  @MaxLength(MAX_CHAT_ROOM_LENGTH)
  room?: string = DEFAULT_CHAT_ROOM;

  @ApiPropertyOptional({
    example: 50,
    default: 50,
    minimum: 1,
    maximum: 100,
    description: 'Jumlah maksimal pesan yang diambil per halaman',
  })
  @IsOptional()
  @Transform(({ value }) => transformOptionalInt(value, 50))
  @IsInt()
  @Min(1)
  @Max(100)
  limit?: number = 50;

  @ApiPropertyOptional({
    example: 42,
    minimum: 1,
    maximum: 2147483647,
    description: 'Cursor ID pesan untuk memuat pesan lebih lama sebelumnya',
  })
  @IsOptional()
  @Transform(({ value }) => transformOptionalInt(value, undefined))
  @IsInt()
  @Min(1)
  @Max(2147483647)
  beforeId?: number;
}
