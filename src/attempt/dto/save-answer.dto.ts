import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsInt, IsOptional, IsPositive } from 'class-validator';

export class SaveAnswerDto {
  @ApiProperty({ example: 201, description: 'ID soal tryout' })
  @IsInt()
  @IsPositive()
  questionId: number;

  @ApiProperty({
    type: Number,
    example: 301,
    description: 'ID opsi jawaban yang dipilih (null untuk mengosongkan pilihan)',
    required: false,
    nullable: true,
  })
  @IsOptional()
  @IsInt()
  @IsPositive()
  selectedOptionId?: number | null;

  @ApiProperty({
    example: false,
    description: 'Penanda ragu-ragu pada soal',
    required: false,
  })
  @IsOptional()
  @IsBoolean()
  isDoubtful?: boolean;
}
