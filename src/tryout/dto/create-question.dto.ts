import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsBoolean,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Min,
  ValidateNested,
} from 'class-validator';
import { QuestionType } from '../../generated/prisma/enums.js';

export class CreateOptionItemDto {
  @ApiProperty({ example: 'A', description: 'Label pilihan jawaban (A, B, C, D, E)' })
  @IsString()
  @IsNotEmpty()
  optionLabel: string;

  @ApiProperty({ example: '12', description: 'Teks pilihan jawaban' })
  @IsString()
  @IsNotEmpty()
  optionText: string;

  @ApiProperty({ example: 'https://cdn.example.com/opt-a.png', required: false })
  @IsString()
  @IsOptional()
  imageUrl?: string;

  @ApiProperty({ example: false, description: 'Penanda jawaban benar', required: false })
  @IsBoolean()
  @IsOptional()
  isCorrect?: boolean;
}

export class CreateQuestionDto {
  @ApiProperty({ example: 'Berapakah akar kuadrat dari 144?', description: 'Teks pertanyaan' })
  @IsString()
  @IsNotEmpty()
  questionText: string;

  @ApiProperty({ example: 'https://cdn.example.com/q1.png', required: false })
  @IsString()
  @IsOptional()
  imageUrl?: string;

  @ApiProperty({
    enum: QuestionType,
    default: QuestionType.MULTIPLE_CHOICE,
    required: false,
  })
  @IsEnum(QuestionType)
  @IsOptional()
  questionType?: QuestionType;

  @ApiProperty({
    example: 'Karena 12 x 12 = 144, maka akar kuadrat 144 adalah 12.',
    required: false,
  })
  @IsString()
  @IsOptional()
  explanationText?: string;

  @ApiProperty({ example: 1.5, description: 'Bobot kesulitan soal (>= 0)', required: false })
  @IsNumber()
  @Min(0)
  @IsOptional()
  difficultyWeight?: number;

  @ApiProperty({ example: 1, description: 'Urutan soal dalam subtes', required: false })
  @IsInt()
  @Min(0)
  @IsOptional()
  orderIndex?: number;

  @ApiProperty({ type: [CreateOptionItemDto], description: 'Daftar pilihan jawaban' })
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => CreateOptionItemDto)
  options: CreateOptionItemDto[];
}
