import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import {
  createDefaultMockPrisma,
  createTestApp,
} from '../helpers/test-app.helper.js';
import { createTestToken } from '../helpers/auth.helper.js';
import { Role } from '../../src/generated/prisma/enums.js';

describe('CORS Configuration E2E Suite (Tiers 1-3)', () => {
  let originalCorsOrigin: string | undefined;
  let activeApp: INestApplication | null = null;

  function buildCorsMockPrisma() {
    const base = createDefaultMockPrisma();
    return {
      ...base,
      discussionThread: {
        findMany: async () => [],
        count: async () => 0,
      },
      userNotification: {
        findMany: async () => [],
        count: async () => 0,
      },
    };
  }

  beforeEach(() => {
    originalCorsOrigin = process.env.CORS_ORIGIN;
  });

  afterEach(async () => {
    if (activeApp) {
      await activeApp.close();
      activeApp = null;
    }
    if (originalCorsOrigin === undefined) {
      delete process.env.CORS_ORIGIN;
    } else {
      process.env.CORS_ORIGIN = originalCorsOrigin;
    }
  });

  it('reflects any request origin with credentials when CORS_ORIGIN is unset (OPTIONS preflight + GET)', async () => {
    delete process.env.CORS_ORIGIN;
    const { app } = await createTestApp({
      mockPrisma: buildCorsMockPrisma(),
      enableCors: true,
    });
    activeApp = app;

    const preflight = await request(app.getHttpServer())
      .options('/discussions')
      .set('Origin', 'http://localhost:5173')
      .set('Access-Control-Request-Method', 'POST')
      .set('Access-Control-Request-Headers', 'Authorization, Content-Type')
      .expect(204);

    expect(preflight.headers['access-control-allow-origin']).toBe(
      'http://localhost:5173',
    );
    expect(preflight.headers['access-control-allow-credentials']).toBe('true');
    expect(preflight.headers['access-control-allow-methods']).toContain('POST');
    expect(
      String(preflight.headers['access-control-allow-headers']).toLowerCase(),
    ).toContain('authorization');
    expect(
      String(preflight.headers['access-control-allow-headers']).toLowerCase(),
    ).toContain('content-type');

    const getRes = await request(app.getHttpServer())
      .get('/discussions')
      .set('Origin', 'https://preview.example.com')
      .expect(200);

    expect(getRes.headers['access-control-allow-origin']).toBe(
      'https://preview.example.com',
    );
    expect(getRes.headers['access-control-allow-credentials']).toBe('true');
  });

  it('falls back to origin: true when CORS_ORIGIN contains only whitespace and commas', async () => {
    process.env.CORS_ORIGIN = '   ,  ,   ';
    const { app } = await createTestApp({
      mockPrisma: buildCorsMockPrisma(),
      enableCors: true,
    });
    activeApp = app;

    const res = await request(app.getHttpServer())
      .get('/discussions')
      .set('Origin', 'http://localhost:5173')
      .expect(200);

    expect(res.headers['access-control-allow-origin']).toBe(
      'http://localhost:5173',
    );
    expect(res.headers['access-control-allow-credentials']).toBe('true');
  });

  it('allows listed comma-separated origins and omits Access-Control-Allow-Origin for unlisted origins', async () => {
    process.env.CORS_ORIGIN =
      'http://localhost:5173, https://app.belajarkita.id';
    const { app } = await createTestApp({
      mockPrisma: buildCorsMockPrisma(),
      enableCors: true,
    });
    activeApp = app;

    const token = createTestToken({ id: 1, role: Role.USER });

    // Allowed origin #1 — OPTIONS preflight
    const allowedPreflight = await request(app.getHttpServer())
      .options('/notifications')
      .set('Origin', 'http://localhost:5173')
      .set('Access-Control-Request-Method', 'PATCH')
      .set('Access-Control-Request-Headers', 'Authorization, Content-Type')
      .expect(204);

    expect(allowedPreflight.headers['access-control-allow-origin']).toBe(
      'http://localhost:5173',
    );
    expect(allowedPreflight.headers['access-control-allow-credentials']).toBe(
      'true',
    );
    expect(allowedPreflight.headers.vary).toContain('Origin');

    // Allowed origin #2 — authenticated GET
    const allowedGet = await request(app.getHttpServer())
      .get('/notifications')
      .set('Authorization', `Bearer ${token}`)
      .set('Origin', 'https://app.belajarkita.id')
      .expect(200);

    expect(allowedGet.headers['access-control-allow-origin']).toBe(
      'https://app.belajarkita.id',
    );
    expect(allowedGet.headers['access-control-allow-credentials']).toBe('true');
    expect(allowedGet.headers.vary).toContain('Origin');

    // Unlisted origin — OPTIONS preflight & GET must NOT emit Access-Control-Allow-Origin
    const deniedPreflight = await request(app.getHttpServer())
      .options('/discussions')
      .set('Origin', 'https://evil.example.com')
      .set('Access-Control-Request-Method', 'GET')
      .expect(204);

    expect(
      deniedPreflight.headers['access-control-allow-origin'],
    ).toBeUndefined();
    expect(deniedPreflight.headers.vary).toContain('Origin');

    const deniedGet = await request(app.getHttpServer())
      .get('/discussions')
      .set('Origin', 'https://evil.example.com')
      .expect(200);

    expect(deniedGet.headers['access-control-allow-origin']).toBeUndefined();
    expect(deniedGet.headers.vary).toContain('Origin');
  });

  it('applies CORS_ORIGIN to Socket.IO /chat gateway handshake when evaluated at module import', async () => {
    process.env.CORS_ORIGIN =
      'http://localhost:5173, https://app.belajarkita.id';

    vi.resetModules();
    try {
      const { createTestApp: createFreshTestApp } = await import(
        '../helpers/test-app.helper.js'
      );
      const { app } = await createFreshTestApp({
        mockPrisma: buildCorsMockPrisma(),
        enableCors: true,
        listen: true,
      });
      activeApp = app;

      const allowedWs = await request(app.getHttpServer())
        .get('/socket.io/?EIO=4&transport=polling')
        .set('Origin', 'http://localhost:5173')
        .expect(200);

      expect(allowedWs.headers['access-control-allow-origin']).toBe(
        'http://localhost:5173',
      );
      expect(allowedWs.headers['access-control-allow-credentials']).toBe(
        'true',
      );

      const deniedWs = await request(app.getHttpServer())
        .get('/socket.io/?EIO=4&transport=polling')
        .set('Origin', 'https://evil.example.com');

      expect(
        deniedWs.headers['access-control-allow-origin'],
      ).toBeUndefined();
    } finally {
      if (activeApp) {
        await activeApp.close();
        activeApp = null;
      }
      vi.resetModules();
    }
  });

  it('enforces CORS_ORIGIN set AFTER module import (simulating ConfigModule .env load) on both POST and /socket.io/', async () => {
    delete process.env.CORS_ORIGIN;
    vi.resetModules();

    try {
      // Import ChatGateway / AppModule while CORS_ORIGIN is still unset
      const { createTestApp: createFreshTestApp } = await import(
        '../helpers/test-app.helper.js'
      );

      // Simulate ConfigModule.forRoot() populating process.env.CORS_ORIGIN from .env
      process.env.CORS_ORIGIN = 'https://app.belajarkita.id';

      const { app } = await createFreshTestApp({
        mockPrisma: buildCorsMockPrisma(),
        enableCors: true,
        listen: true,
      });
      activeApp = app;

      // HTTP POST allowed vs denied
      const allowedPost = await request(app.getHttpServer())
        .post('/auth/login')
        .set('Origin', 'https://app.belajarkita.id')
        .send({});
      expect(allowedPost.headers['access-control-allow-origin']).toBe(
        'https://app.belajarkita.id',
      );
      expect(allowedPost.headers['access-control-allow-credentials']).toBe(
        'true',
      );

      const deniedPost = await request(app.getHttpServer())
        .post('/auth/login')
        .set('Origin', 'https://evil.example.com')
        .send({});
      expect(
        deniedPost.headers['access-control-allow-origin'],
      ).toBeUndefined();

      // Socket.IO /chat allowed vs denied
      const allowedWs = await request(app.getHttpServer())
        .get('/socket.io/?EIO=4&transport=polling')
        .set('Origin', 'https://app.belajarkita.id')
        .expect(200);
      expect(allowedWs.headers['access-control-allow-origin']).toBe(
        'https://app.belajarkita.id',
      );
      expect(allowedWs.headers['access-control-allow-credentials']).toBe(
        'true',
      );

      const deniedWs = await request(app.getHttpServer())
        .get('/socket.io/?EIO=4&transport=polling')
        .set('Origin', 'https://evil.example.com');
      expect(
        deniedWs.headers['access-control-allow-origin'],
      ).toBeUndefined();
    } finally {
      if (activeApp) {
        await activeApp.close();
        activeApp = null;
      }
      vi.resetModules();
    }
  });
});
