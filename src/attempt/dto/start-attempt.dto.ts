import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsPositive } from 'class-validator';

export class StartAttemptDto {
  @ApiProperty({ example: 1, description: 'ID paket tryout yang akan dikerjakan' })
  @IsInt()
  @IsPositive()
  packageId: number;
}
