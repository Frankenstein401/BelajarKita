import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsOptional, IsString, Min } from 'class-validator';

export class CreateSubtestDto {
  @ApiProperty({ example: 'Kemampuan Penalaran Umum', description: 'Nama subtes' })
  @IsString()
  @IsNotEmpty()
  subtestName: string;

  @ApiProperty({ example: 30, description: 'Durasi pengerjaan subtes dalam menit' })
  @IsInt()
  @Min(1)
  durationMinutes: number;

  @ApiProperty({ example: 20, description: 'Jumlah soal dalam subtes', required: false })
  @IsInt()
  @Min(0)
  @IsOptional()
  questionCount?: number;

  @ApiProperty({ example: 1, description: 'Urutan subtes dalam paket', required: false })
  @IsInt()
  @Min(0)
  @IsOptional()
  orderIndex?: number;
}
