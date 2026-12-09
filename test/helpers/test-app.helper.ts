import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import { PrismaService } from '../../src/prisma/prisma.service.js';
import { AppModule } from '../../src/app.module.js';
import { AppCorsOptions, getCorsOptions } from '../../src/common/utils/cors.util.js';

export interface CreateTestAppOptions {
  imports?: any[];
  mockPrisma?: any;
  overrideProviders?: Array<{ provide: any; useValue: any }>;
  useRealPrisma?: boolean;
  enableCors?: boolean | AppCorsOptions;
  listen?: boolean;
}

export function createDefaultMockPrisma() {
  const mock: any = {
    $connect: async () => {},
    $disconnect: async () => {},
    $queryRaw: async () => [{ id: 1 }],
    $transaction: async (cbOrArr: any) => {
      if (typeof cbOrArr === 'function') {
        return cbOrArr(mock);
      }
      return Promise.all(cbOrArr);
    },
    coinWallet: {
      findUnique: async () => null,
      findUniqueOrThrow: async (args: any) => ({
        id: args?.where?.id ?? 1,
        uuid: '00000000-0000-0000-0000-000000000001',
        userId: 1,
        balance: 0,
        lockedBalance: 0,
        createdAt: new Date(),
        updatedAt: new Date(),
      }),
      findFirst: async () => null,
      findMany: async () => [],
      create: async (args: any) => ({
        id: 1,
        uuid: '00000000-0000-0000-0000-000000000001',
        userId: 1,
        balance: 0,
        lockedBalance: 0,
        createdAt: new Date(),
        updatedAt: new Date(),
        ...args?.data,
      }),
      upsert: async (args: any) => ({
        id: 1,
        uuid: '00000000-0000-0000-0000-000000000001',
        userId: args?.where?.userId ?? 1,
        balance: 0,
        lockedBalance: 0,
        createdAt: new Date(),
        updatedAt: new Date(),
        ...args?.create,
      }),
      update: async (args: any) => ({
        id: args?.where?.id ?? 1,
        ...args?.data,
      }),
      updateMany: async () => ({ count: 1 }),
      delete: async () => ({}),
      count: async () => 0,
    },
    coinTransaction: {
      findUnique: async () => null,
      findFirst: async () => null,
      findMany: async () => [],
      create: async (args: any) => ({
        id: 1,
        uuid: '00000000-0000-0000-0000-000000000002',
        createdAt: new Date(),
        ...args?.data,
      }),
      count: async () => 0,
    },
    coinPackage: {
      findUnique: async () => null,
      findFirst: async () => null,
      findMany: async () => [],
      create: async (args: any) => ({
        id: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
        deletedAt: null,
        ...args?.data,
      }),
      update: async (args: any) => ({
        id: args?.where?.id ?? 1,
        ...args?.data,
      }),
      delete: async () => ({}),
      count: async () => 0,
    },
    membershipPlan: {
      findUnique: async () => null,
      findFirst: async () => null,
      findMany: async () => [],
      create: async (args: any) => ({
        id: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
        deletedAt: null,
        ...args?.data,
      }),
      update: async (args: any) => ({
        id: args?.where?.id ?? 1,
        ...args?.data,
      }),
      delete: async () => ({}),
      count: async () => 0,
    },
  };
  return mock;
}

export async function createTestApp(options: CreateTestAppOptions = {}): Promise<{
  app: INestApplication;
  moduleFixture: TestingModule;
}> {
  const moduleBuilder = Test.createTestingModule({
    imports: options.imports ?? [AppModule],
  });

  if (!options.useRealPrisma) {
    const prismaMock = options.mockPrisma ?? createDefaultMockPrisma();
    moduleBuilder.overrideProvider(PrismaService).useValue(prismaMock);
  }

  if (options.overrideProviders) {
    for (const override of options.overrideProviders) {
      moduleBuilder.overrideProvider(override.provide).useValue(override.useValue);
    }
  }

  const moduleFixture = await moduleBuilder.compile();
  const app = moduleFixture.createNestApplication();

  if (options.enableCors === true) {
    app.enableCors(getCorsOptions());
  } else if (options.enableCors && typeof options.enableCors === 'object') {
    app.enableCors(options.enableCors);
  }

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    }),
  );

  if (options.listen) {
    await app.listen(0, '127.0.0.1');
  } else {
    await app.init();
  }
  return { app, moduleFixture };
}
