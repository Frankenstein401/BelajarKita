import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty } from 'class-validator';

export class AddReputationDto {
  @ApiProperty({ example: 10, description: 'Jumlah poin reputasi yang ditambahkan (bisa positif/negatif)' })
  @IsInt()
  @IsNotEmpty()
  points: number;
}
