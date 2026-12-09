import { ApiProperty } from '@nestjs/swagger';
import { IsInt, Max, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class UnlockCoinDto {
  @ApiProperty({
    example: 50,
    description: 'Jumlah koin yang dibuka dari saldo terkunci',
    minimum: 1,
    maximum: 2147483647,
  })
  @IsInt()
  @Min(1)
  @Max(2147483647)
  @Type(() => Number)
  amount: number;
}
