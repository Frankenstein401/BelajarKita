import { ApiProperty } from '@nestjs/swagger';
import {
  IsBoolean,
  IsDateString,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsPositive,
  IsString,
  Min,
} from 'class-validator';

export class CreatePackageDto {
  @ApiProperty({ example: 1, description: 'ID program pembelajaran' })
  @IsInt()
  @IsPositive()
  programId: number;

  @ApiProperty({ example: 'Tryout Akbar UTBK Seri 1', description: 'Judul paket tryout' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({ example: 'Simulasi berbasis komputer waktu nyata', description: 'Deskripsi paket' })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({ example: 120, description: 'Total durasi pengerjaan dalam menit' })
  @IsInt()
  @Min(1)
  totalDurationMinutes: number;

  @ApiProperty({ example: true, description: 'Apakah paket tryout gratis', required: false })
  @IsBoolean()
  @IsOptional()
  isFree?: boolean;

  @ApiProperty({
    example: '2026-12-01T08:00:00.000Z',
    description: 'Waktu mulai jendela tryout (ISO-8601)',
    required: false,
  })
  @IsDateString()
  @IsOptional()
  startTime?: string;

  @ApiProperty({
    example: '2026-12-01T18:00:00.000Z',
    description: 'Waktu berakhir jendela tryout (ISO-8601)',
    required: false,
  })
  @IsDateString()
  @IsOptional()
  endTime?: string;

  @ApiProperty({ example: true, description: 'Status aktif paket', required: false })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}
