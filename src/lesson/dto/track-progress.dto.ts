import { ApiProperty } from '@nestjs/swagger';
import { IsInt, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class TrackProgressDto {
  @ApiProperty({ example: 120, description: 'Posisi detik tontonan (harus integer >= 0)' })
  @Type(() => Number)
  @IsInt({ message: 'lastWatchedSecond must be an integer' })
  @Min(0, { message: 'lastWatchedSecond must be non-negative' })
  lastWatchedSecond: number;
}
