import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class LoginDto {
  @ApiProperty({ example: 'kenstein', description: 'Username atau email terdaftar' })
  @IsString()
  @IsNotEmpty()
  identifier: string;

  @ApiProperty({ example: 'secret123', description: 'Kata sandi pengguna' })
  @IsString()
  @IsNotEmpty()
  password: string;
}
