import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString, MaxLength } from 'class-validator';

export class UpdateProfileDto {
  @ApiProperty({ example: 'Ken Stein', description: 'Nama lengkap pengguna', required: false })
  @IsString()
  @IsOptional()
  fullName?: string;

  @ApiProperty({ example: '081234567890', description: 'Nomor handphone', required: false })
  @IsString()
  @IsOptional()
  noHandphone?: string;

  @ApiProperty({ example: 'Siswa pejuang UTBK SNBT 2026', description: 'Biografi singkat', required: false })
  @IsString()
  @IsOptional()
  @MaxLength(500)
  bio?: string;

  @ApiProperty({ example: '12 SMA', description: 'Tingkat kelas / jenjang', required: false })
  @IsString()
  @IsOptional()
  gradeLevel?: string;

  @ApiProperty({ example: 'SMA Negeri 1 Jakarta', description: 'Nama sekolah / institusi', required: false })
  @IsString()
  @IsOptional()
  schoolName?: string;
}
