import { ApiProperty } from '@nestjs/swagger';
import { ArrayNotEmpty, IsArray, IsInt } from 'class-validator';
import { Type } from 'class-transformer';

export class ReorderModulesDto {
  @ApiProperty({
    example: [12, 10, 11],
    description: 'Daftar ID modul kursus sesuai urutan baru yang diinginkan',
    type: [Number],
  })
  @IsArray()
  @ArrayNotEmpty()
  @IsInt({ each: true })
  @Type(() => Number)
  orderedIds: number[];
}
