import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsInt, IsOptional } from 'class-validator';

export class QueryLeaderboardDto {
  @ApiPropertyOptional({ example: 1, description: 'Halaman leaderboard' })
  @Transform(({ value }) => {
    const num = Number(value);
    return Number.isFinite(num) && num >= 1 ? Math.floor(num) : 1;
  })
  @IsInt()
  @IsOptional()
  page?: number = 1;

  @ApiPropertyOptional({ example: 10, description: 'Jumlah peringkat per halaman' })
  @Transform(({ value }) => {
    const num = Number(value);
    return Number.isFinite(num) && num >= 1 ? Math.min(100, Math.floor(num)) : 10;
  })
  @IsInt()
  @IsOptional()
  limit?: number = 10;
}
