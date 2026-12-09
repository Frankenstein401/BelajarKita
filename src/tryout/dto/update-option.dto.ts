import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsOptional, IsString } from 'class-validator';

export class UpdateOptionDto {
  @ApiProperty({ example: 'C', required: false })
  @IsString()
  @IsOptional()
  optionLabel?: string;

  @ApiProperty({ example: '12 (Dua belas)', required: false })
  @IsString()
  @IsOptional()
  optionText?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  imageUrl?: string;

  @ApiProperty({ example: true, required: false })
  @IsBoolean()
  @IsOptional()
  isCorrect?: boolean;
}
