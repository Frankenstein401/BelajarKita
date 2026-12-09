import { Controller, Post, Body, Get, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { AuthService } from './auth.service.js';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';
import { JwtAuthGuard } from './guards/jwt-auth.guard.js';
import { CurrentUser } from './decorators/current-user.decorator.js';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @ApiOperation({ summary: 'Registrasi akun pengguna baru' })
  @ApiResponse({ status: 201, description: 'Registrasi berhasil dan mengembalikan token JWT' })
  @ApiResponse({ status: 409, description: 'Username atau email sudah digunakan' })
  register(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto);
  }

  @Post('login')
  @ApiOperation({ summary: 'Masuk dengan username atau email' })
  @ApiResponse({ status: 200, description: 'Login berhasil dan mengembalikan token JWT' })
  @ApiResponse({ status: 401, description: 'Kredensial tidak valid atau akun dinonaktifkan' })
  login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Mendapatkan profil akun yang sedang login' })
  @ApiResponse({ status: 200, description: 'Data akun pengguna terotentikasi' })
  @ApiResponse({ status: 401, description: 'Token tidak valid atau belum login' })
  getMe(@CurrentUser('id') userId: number) {
    return this.authService.getMe(userId);
  }
}
