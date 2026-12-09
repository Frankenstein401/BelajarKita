import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';
import { DiscussionCategory } from '../../generated/prisma/enums.js';

export class CreateDiscussionDto {
  @ApiProperty({
    type: String,
    example: 'Cara menyelesaikan integral parsial?',
    maxLength: 191,
    description: 'Judul diskusi',
  })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @IsNotEmpty({ message: 'Judul diskusi tidak boleh kosong' })
  @MaxLength(191, { message: 'Judul diskusi maksimal 191 karakter' })
  title: string;

  @ApiProperty({
    type: String,
    example: 'Bagaimana menentukan u dan dv pada soal integral parsial?',
    description: 'Isi pertanyaan atau konten diskusi',
  })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @IsNotEmpty({ message: 'Konten diskusi tidak boleh kosong' })
  content: string;

  @ApiPropertyOptional({
    enum: DiscussionCategory,
    default: DiscussionCategory.GENERAL,
    example: DiscussionCategory.GENERAL,
    description: 'Kategori diskusi',
  })
  @IsOptional()
  @IsEnum(DiscussionCategory)
  category?: DiscussionCategory = DiscussionCategory.GENERAL;

  @ApiPropertyOptional({
    type: Number,
    example: 1,
    minimum: 1,
    maximum: 2147483647,
    nullable: true,
    description: 'ID soal tryout terkait (wajib untuk kategori TRYOUT_QUESTION)',
  })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(2147483647)
  tryoutQuestionId?: number | null;

  @ApiPropertyOptional({
    type: Number,
    example: 1,
    minimum: 1,
    maximum: 2147483647,
    nullable: true,
    description:
      'ID materi pelajaran terkait (wajib untuk kategori COURSE_LESSON)',
  })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(2147483647)
  lessonId?: number | null;

  @ApiPropertyOptional({
    type: Number,
    default: 0,
    minimum: 0,
    maximum: 2147483647,
    example: 50,
    description: 'Jumlah koin bounty yang dikunci untuk jawaban terbaik',
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(2147483647)
  bountyCoins?: number = 0;
}
