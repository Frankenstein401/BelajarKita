import { JwtService } from '@nestjs/jwt';
import { Role } from '../../src/generated/prisma/enums.js';

export interface TestUserPayload {
  id?: number;
  uuid?: string;
  username?: string;
  role?: Role;
}

export const TEST_JWT_SECRET = 'belajar_kita_secret_jwt_key_2026';

export function createTestToken(
  payload: TestUserPayload = {},
  secret = TEST_JWT_SECRET,
): string {
  const jwt = new JwtService({ secret });
  return jwt.sign({
    id: payload.id ?? 1,
    uuid: payload.uuid ?? '00000000-0000-0000-0000-000000000001',
    username: payload.username ?? 'test_student',
    role: payload.role ?? Role.USER,
  });
}

export function createAdminToken(
  payload: TestUserPayload = {},
  secret = TEST_JWT_SECRET,
): string {
  return createTestToken(
    {
      id: payload.id ?? 999,
      uuid: payload.uuid ?? '00000000-0000-0000-0000-000000000999',
      username: payload.username ?? 'admin_user',
      role: Role.ADMIN,
      ...payload,
    },
    secret,
  );
}
