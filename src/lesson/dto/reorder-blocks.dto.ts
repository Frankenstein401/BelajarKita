import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsInt, ArrayNotEmpty } from 'class-validator';
import { Type } from 'class-transformer';

export class ReorderBlocksDto {
  @ApiProperty({ example: [503, 501, 502], description: 'Daftar ID blok berurutan' })
  @IsArray()
  @ArrayNotEmpty()
  @IsInt({ each: true })
  @Type(() => Number)
  orderedIds: number[];
}
