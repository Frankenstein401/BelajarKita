import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';
import {
  DEFAULT_CHAT_ROOM,
  MAX_CHAT_ROOM_LENGTH,
  normalizeChatRoom,
} from '../chat.utils.js';

export class SendChatMessageDto {
  @ApiPropertyOptional({
    example: DEFAULT_CHAT_ROOM,
    default: DEFAULT_CHAT_ROOM,
    maxLength: MAX_CHAT_ROOM_LENGTH,
    description: 'Nama channel/room chat tujuan (default: GLOBAL)',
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

  @ApiProperty({
    example: 'Halo teman-teman! Ada yang sudah coba Tryout UTBK #1?',
    description: 'Isi pesan chat (tidak boleh kosong)',
  })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @IsNotEmpty({ message: 'Pesan chat tidak boleh kosong' })
  message: string;

  @ApiPropertyOptional({
    type: Number,
    example: 12,
    minimum: 1,
    maximum: 2147483647,
    nullable: true,
    description: 'ID pesan yang dibalas (opsional)',
  })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(2147483647)
  replyToId?: number | null;
}
