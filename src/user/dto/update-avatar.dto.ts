import { ApiProperty } from '@nestjs/swagger';
import { IsIn, IsOptional, IsString, IsUrl } from 'class-validator';
import { PRESET_AVATAR_STYLES } from '../../common/utils/avatar.util.js';
import type { PresetAvatarStyle } from '../../common/utils/avatar.util.js';

export class UpdateAvatarDto {
  @ApiProperty({
    example: 'https://api.dicebear.com/9.x/bottts/svg?seed=kenstein',
    description: 'URL gambar avatar langsung (jika ada)',
    required: false,
  })
  @IsUrl()
  @IsOptional()
  avatarUrl?: string;

  @ApiProperty({
    example: 'bottts',
    enum: PRESET_AVATAR_STYLES,
    description: 'Preset gaya avatar (alternatif tanpa upload file: bottts, adventurer, lorelei, thumbs, pixel-art, notionists)',
    required: false,
  })
  @IsIn(PRESET_AVATAR_STYLES)
  @IsOptional()
  presetStyle?: PresetAvatarStyle;

  @ApiProperty({
    example: 'my-custom-seed',
    description: 'Kata kunci/seed untuk preset avatar',
    required: false,
  })
  @IsString()
  @IsOptional()
  presetSeed?: string;
}
