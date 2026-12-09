import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsInt, IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { QuestionType } from '../../generated/prisma/enums.js';

export class UpdateQuestionDto {
  @ApiProperty({ example: 'Berapakah nilai 12 kuadrat?', required: false })
  @IsString()
  @IsOptional()
  questionText?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  imageUrl?: string;

  @ApiProperty({ enum: QuestionType, required: false })
  @IsEnum(QuestionType)
  @IsOptional()
  questionType?: QuestionType;

  @ApiProperty({ example: '12 x 12 = 144.', required: false })
  @IsString()
  @IsOptional()
  explanationText?: string;

  @ApiProperty({ example: 2.5, required: false })
  @IsNumber()
  @Min(0)
  @IsOptional()
  difficultyWeight?: number;

  @ApiProperty({ example: 1, required: false })
  @IsInt()
  @Min(0)
  @IsOptional()
  orderIndex?: number;
}
