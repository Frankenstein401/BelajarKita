import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  Min,
} from 'class-validator';

export class CreateReplyDto {
  @ApiProperty({
    type: String,
    example: 'Gunakan aturan LIATE untuk memilih u.',
    description: 'Isi balasan diskusi',
  })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @IsNotEmpty({ message: 'Isi balasan tidak boleh kosong' })
  content: string;

  @ApiPropertyOptional({
    type: Number,
    example: 1,
    minimum: 1,
    maximum: 2147483647,
    nullable: true,
    description:
      'ID balasan induk jika membalas balasan tertentu dalam thread yang sama (opsional)',
  })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(2147483647)
  parentReplyId?: number | null;
}
