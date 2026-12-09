import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsString, IsNotEmpty, IsOptional, IsInt, Min, ValidateIf } from 'class-validator';
import { Type } from 'class-transformer';
import { LessonBlockType } from '../../generated/prisma/enums.js';

export class CreateBlockDto {
  @ApiProperty({ enum: LessonBlockType, example: LessonBlockType.TEXT, description: 'Tipe polymorphic block' })
  @IsEnum(LessonBlockType, { message: 'Invalid blockType enum' })
  blockType: LessonBlockType;

  @ApiPropertyOptional({ example: 'Konten teks penjelasan materi' })
  @ValidateIf((o: CreateBlockDto) =>
    ([LessonBlockType.TEXT, LessonBlockType.CODE, LessonBlockType.CALLOUT] as LessonBlockType[]).includes(o.blockType),
  )
  @IsNotEmpty({ message: 'textContent is required for TEXT, CODE, and CALLOUT blocks' })
  @IsString()
  textContent?: string;

  @ApiPropertyOptional({ example: 'https://cdn.example.com/asset.png' })
  @ValidateIf((o: CreateBlockDto) =>
    ([LessonBlockType.IMAGE, LessonBlockType.VIDEO] as LessonBlockType[]).includes(o.blockType),
  )
  @IsNotEmpty({ message: 'mediaUrl is required for IMAGE and VIDEO blocks' })
  @IsString()
  mediaUrl?: string;

  @ApiPropertyOptional({ example: 'typescript / WARNING / Caption gambar' })
  @IsOptional()
  @IsString()
  caption?: string;

  @ApiPropertyOptional({ example: 0, default: 0 })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Type(() => Number)
  orderIndex?: number;
}
