import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString, MinLength } from 'class-validator';
import { Role } from '../../generated/prisma/enums.js';

export class CreateUserDto {
  @ApiProperty({ example: 'siswa_baru' })
  @IsString()
  @IsNotEmpty()
  username: string;

  @ApiProperty({ example: 'siswa@belajarkita.id' })
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ApiProperty({ example: 'password123' })
  @IsString()
  @MinLength(6)
  password: string;

  @ApiProperty({ enum: Role, required: false, default: Role.USER })
  @IsEnum(Role)
  @IsOptional()
  role?: Role;
}


