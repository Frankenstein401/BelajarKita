import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { Request } from 'express';
import { AuthenticatedUser } from '../decorators/current-user.decorator.js';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<Request>();
    const token = this.extractTokenFromHeader(request);

    if (!token) {
      throw new UnauthorizedException('Token autentikasi tidak ditemukan');
    }

    try {
      const secret = this.configService.get<string>('JWT_SECRET') ?? 'belajar_kita_secret_jwt_key_2026';
      const payload = await this.jwtService.verifyAsync<AuthenticatedUser>(token, {
        secret,
      });

      (request as any).user = {
        id: payload.id,
        uuid: payload.uuid,
        username: payload.username,
        role: payload.role,
      };
    } catch {
      throw new UnauthorizedException('Token tidak valid atau telah kedaluwarsa');
    }

    return true;
  }

  private extractTokenFromHeader(request: Request): string | undefined {
    const [type, token] = request.headers.authorization?.split(' ') ?? [];
    return type === 'Bearer' ? token : undefined;
  }
}
