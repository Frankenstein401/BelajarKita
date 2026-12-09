import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MinLength } from 'class-validator';

export class ChangePasswordDto {
  @ApiProperty({ example: 'oldSecret123', description: 'Kata sandi saat ini' })
  @IsString()
  @IsNotEmpty()
  currentPassword: string;

  @ApiProperty({ example: 'newSecret456', description: 'Kata sandi baru (minimal 6 karakter)' })
  @IsString()
  @IsNotEmpty()
  @MinLength(6)
  newPassword: string;
}
