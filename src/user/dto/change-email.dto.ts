import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class ChangeEmailDto {
  @ApiProperty({ example: 'newemail@example.com', description: 'Alamat email baru' })
  @IsEmail()
  @IsNotEmpty()
  newEmail: string;

  @ApiProperty({ example: 'secret123', description: 'Kata sandi saat ini untuk konfirmasi' })
  @IsString()
  @IsNotEmpty()
  password: string;
}
