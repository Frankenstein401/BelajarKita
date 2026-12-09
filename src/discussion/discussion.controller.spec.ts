import { BadRequestException, ValidationPipe } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Test, TestingModule } from '@nestjs/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AppModule } from '../app.module.js';
import { AuthModule } from '../auth/auth.module.js';
import type { AuthenticatedUser } from '../auth/decorators/current-user.decorator.js';
import { createSwaggerDocument } from '../common/utils/swagger.util.js';
import { DiscussionCategory, Role } from '../generated/prisma/enums.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { DiscussionController } from './discussion.controller.js';
import { DiscussionModule } from './discussion.module.js';
import { DiscussionService } from './discussion.service.js';
import { CreateDiscussionDto } from './dto/create-discussion.dto.js';
import { CreateReplyDto } from './dto/create-reply.dto.js';
import { QueryDiscussionDto } from './dto/query-discussion.dto.js';

describe('DiscussionController', () => {
  let controller: DiscussionController;
  let discussionService: {
    findAll: any;
    findOne: any;
    create: any;
    createReply: any;
    toggleVote: any;
    selectBestAnswer: any;
    remove: any;
  };

  beforeEach(async () => {
    discussionService = {
      findAll: vi.fn(),
      findOne: vi.fn(),
      create: vi.fn(),
      createReply: vi.fn(),
      toggleVote: vi.fn(),
      selectBestAnswer: vi.fn(),
      remove: vi.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [DiscussionController],
      providers: [
        { provide: DiscussionService, useValue: discussionService },
        { provide: JwtService, useValue: { verifyAsync: vi.fn() } },
        {
          provide: ConfigService,
          useValue: { get: vi.fn().mockReturnValue('test_secret') },
        },
      ],
    }).compile();

    controller = module.get<DiscussionController>(DiscussionController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('delegates all 7 controller endpoints to DiscussionService', async () => {
    const user: AuthenticatedUser = {
      id: 10,
      uuid: 'u-10',
      username: 'andi',
      role: Role.USER,
    };

    discussionService.findAll.mockResolvedValue({ data: [], total: 0 });
    discussionService.toggleVote.mockResolvedValue({ voted: true, upvoteCount: 1 });
    discussionService.findOne.mockResolvedValue({ id: 1 });
    discussionService.create.mockResolvedValue({ id: 1 });
    discussionService.createReply.mockResolvedValue({ id: 2 });
    discussionService.selectBestAnswer.mockResolvedValue({ bestReplyId: 2 });
    discussionService.remove.mockResolvedValue({ id: 1, unlockedBountyCoins: 0 });

    const query: QueryDiscussionDto = { page: 1, limit: 20 };
    const createDto: CreateDiscussionDto = { title: 'Judul', content: 'Isi' };
    const replyDto: CreateReplyDto = { content: 'Balas' };

    expect(await controller.findAll(query)).toEqual({ data: [], total: 0 });
    expect(discussionService.findAll).toHaveBeenCalledWith(query);

    expect(await controller.toggleVote(10, 5)).toEqual({
      voted: true,
      upvoteCount: 1,
    });
    expect(discussionService.toggleVote).toHaveBeenCalledWith(10, 5);

    expect(await controller.findOne(1)).toEqual({ id: 1 });
    expect(discussionService.findOne).toHaveBeenCalledWith(1);

    expect(await controller.create(10, createDto)).toEqual({ id: 1 });
    expect(discussionService.create).toHaveBeenCalledWith(10, createDto);

    expect(await controller.createReply(10, 1, replyDto)).toEqual({ id: 2 });
    expect(discussionService.createReply).toHaveBeenCalledWith(10, 1, replyDto);

    expect(await controller.selectBestAnswer(10, 1, 2)).toEqual({
      bestReplyId: 2,
    });
    expect(discussionService.selectBestAnswer).toHaveBeenCalledWith(10, 1, 2);

    expect(await controller.remove(user, 1)).toEqual({
      id: 1,
      unlockedBountyCoins: 0,
    });
    expect(discussionService.remove).toHaveBeenCalledWith(user, 1);
  });

  describe('DTO ValidationPipe contracts', () => {
    const validationPipe = new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    });

    it('transforms QueryDiscussionDto query strings cleanly including isResolved and blank values', async () => {
      const parsed = (await validationPipe.transform(
        {
          category: ' TRYOUT_QUESTION ',
          tryoutQuestionId: '12',
          lessonId: '',
          search: '  integral  ',
          isResolved: 'false',
          page: '2',
          limit: '50',
        },
        { type: 'query', metatype: QueryDiscussionDto },
      )) as QueryDiscussionDto;

      expect(parsed.category).toBe(DiscussionCategory.TRYOUT_QUESTION);
      expect(parsed.tryoutQuestionId).toBe(12);
      expect(parsed.lessonId).toBeUndefined();
      expect(parsed.search).toBe('integral');
      expect(parsed.isResolved).toBe(false);
      expect(parsed.page).toBe(2);
      expect(parsed.limit).toBe(50);

      const blankParsed = (await validationPipe.transform(
        { isResolved: '', search: '   ', page: '', limit: '' },
        { type: 'query', metatype: QueryDiscussionDto },
      )) as QueryDiscussionDto;

      expect(blankParsed.isResolved).toBeUndefined();
      expect(blankParsed.search).toBeUndefined();
      expect(blankParsed.page).toBe(1);
      expect(blankParsed.limit).toBe(20);
    });

    it('rejects invalid QueryDiscussionDto params', async () => {
      await expect(
        validationPipe.transform(
          { isResolved: 'invalid' },
          { type: 'query', metatype: QueryDiscussionDto },
        ),
      ).rejects.toThrow(BadRequestException);

      await expect(
        validationPipe.transform(
          { category: 'INVALID_CAT' },
          { type: 'query', metatype: QueryDiscussionDto },
        ),
      ).rejects.toThrow(BadRequestException);

      await expect(
        validationPipe.transform(
          { tryoutQuestionId: '0' },
          { type: 'query', metatype: QueryDiscussionDto },
        ),
      ).rejects.toThrow(BadRequestException);

      await expect(
        validationPipe.transform(
          { page: 'abc' },
          { type: 'query', metatype: QueryDiscussionDto },
        ),
      ).rejects.toThrow(BadRequestException);

      await expect(
        validationPipe.transform(
          { limit: true },
          { type: 'query', metatype: QueryDiscussionDto },
        ),
      ).rejects.toThrow(BadRequestException);

      await expect(
        validationPipe.transform(
          { unknownKey: 'x' },
          { type: 'query', metatype: QueryDiscussionDto },
        ),
      ).rejects.toThrow(BadRequestException);

      await expect(
        validationPipe.transform(
          { page: '999999999999999999' },
          { type: 'query', metatype: QueryDiscussionDto },
        ),
      ).rejects.toThrow(BadRequestException);

      await expect(
        validationPipe.transform(
          { tryoutQuestionId: '99999999999999999999' },
          { type: 'query', metatype: QueryDiscussionDto },
        ),
      ).rejects.toThrow(BadRequestException);

      await expect(
        validationPipe.transform(
          { lessonId: '99999999999999999999' },
          { type: 'query', metatype: QueryDiscussionDto },
        ),
      ).rejects.toThrow(BadRequestException);

      const maxValidPage = (await validationPipe.transform(
        { page: '999999' },
        { type: 'query', metatype: QueryDiscussionDto },
      )) as QueryDiscussionDto;
      expect(maxValidPage.page).toBe(999999);
    });

    it('accepts valid CreateDiscussionDto including null tryoutQuestionId/lessonId and trims title/content', async () => {
      const parsed = (await validationPipe.transform(
        {
          title: '  Judul Diskusi  ',
          content: '  Isi pertanyaan  ',
          tryoutQuestionId: null,
          lessonId: null,
          bountyCoins: 25,
        },
        { type: 'body', metatype: CreateDiscussionDto },
      )) as CreateDiscussionDto;

      expect(parsed.title).toBe('Judul Diskusi');
      expect(parsed.content).toBe('Isi pertanyaan');
      expect(parsed.category).toBe(DiscussionCategory.GENERAL);
      expect(parsed.tryoutQuestionId).toBeNull();
      expect(parsed.lessonId).toBeNull();
      expect(parsed.bountyCoins).toBe(25);
    });

    it('rejects invalid CreateDiscussionDto values (empty, >191 title, non-int IDs/bounty, unknown keys)', async () => {
      await expect(
        validationPipe.transform(
          { title: '   ', content: 'Isi' },
          { type: 'body', metatype: CreateDiscussionDto },
        ),
      ).rejects.toThrow(BadRequestException);

      await expect(
        validationPipe.transform(
          { title: 'a'.repeat(192), content: 'Isi' },
          { type: 'body', metatype: CreateDiscussionDto },
        ),
      ).rejects.toThrow(BadRequestException);

      await expect(
        validationPipe.transform(
          { title: 'Judul', content: 'Isi', tryoutQuestionId: '5' },
          { type: 'body', metatype: CreateDiscussionDto },
        ),
      ).rejects.toThrow(BadRequestException);

      await expect(
        validationPipe.transform(
          { title: 'Judul', content: 'Isi', lessonId: true },
          { type: 'body', metatype: CreateDiscussionDto },
        ),
      ).rejects.toThrow(BadRequestException);

      await expect(
        validationPipe.transform(
          { title: 'Judul', content: 'Isi', bountyCoins: -1 },
          { type: 'body', metatype: CreateDiscussionDto },
        ),
      ).rejects.toThrow(BadRequestException);

      await expect(
        validationPipe.transform(
          { title: 'Judul', content: 'Isi', bountyCoins: 1.5 },
          { type: 'body', metatype: CreateDiscussionDto },
        ),
      ).rejects.toThrow(BadRequestException);

      await expect(
        validationPipe.transform(
          { title: 'Judul', content: 'Isi', extraField: 'forbidden' },
          { type: 'body', metatype: CreateDiscussionDto },
        ),
      ).rejects.toThrow(BadRequestException);

      await expect(
        validationPipe.transform(
          { title: 'Judul', content: 'Isi', bountyCoins: 3_000_000_000 },
          { type: 'body', metatype: CreateDiscussionDto },
        ),
      ).rejects.toThrow(BadRequestException);

      await expect(
        validationPipe.transform(
          { title: 'Judul', content: 'Isi', tryoutQuestionId: 2_147_483_648 },
          { type: 'body', metatype: CreateDiscussionDto },
        ),
      ).rejects.toThrow(BadRequestException);

      await expect(
        validationPipe.transform(
          { title: 'Judul', content: 'Isi', lessonId: 2_147_483_648 },
          { type: 'body', metatype: CreateDiscussionDto },
        ),
      ).rejects.toThrow(BadRequestException);
    });

    it('validates CreateReplyDto including null parentReplyId and rejects non-integer parentReplyId', async () => {
      const parsed = (await validationPipe.transform(
        { content: '  Ini balasan  ', parentReplyId: null },
        { type: 'body', metatype: CreateReplyDto },
      )) as CreateReplyDto;

      expect(parsed.content).toBe('Ini balasan');
      expect(parsed.parentReplyId).toBeNull();

      await expect(
        validationPipe.transform(
          { content: '   ' },
          { type: 'body', metatype: CreateReplyDto },
        ),
      ).rejects.toThrow(BadRequestException);

      await expect(
        validationPipe.transform(
          { content: 'Ok', parentReplyId: '5' },
          { type: 'body', metatype: CreateReplyDto },
        ),
      ).rejects.toThrow(BadRequestException);

      await expect(
        validationPipe.transform(
          { content: 'Ok', parentReplyId: true },
          { type: 'body', metatype: CreateReplyDto },
        ),
      ).rejects.toThrow(BadRequestException);

      await expect(
        validationPipe.transform(
          { content: 'Ok', parentReplyId: 0 },
          { type: 'body', metatype: CreateReplyDto },
        ),
      ).rejects.toThrow(BadRequestException);

      await expect(
        validationPipe.transform(
          { content: 'Ok', parentReplyId: 2_147_483_648 },
          { type: 'body', metatype: CreateReplyDto },
        ),
      ).rejects.toThrow(BadRequestException);
    });
  });

  describe('Module DI wiring & Swagger OpenAPI schemas', () => {
    it('DiscussionModule initializes cleanly with mocked PrismaService and emits accurate OpenAPI schemas without "type": "object"', async () => {
      const mockPrisma = {
        $connect: vi.fn(),
        $disconnect: vi.fn(),
      };

      const moduleRef = await Test.createTestingModule({
        imports: [
          ConfigModule.forRoot({ isGlobal: true }),
          AuthModule,
          DiscussionModule,
        ],
      })
        .overrideProvider(PrismaService)
        .useValue(mockPrisma)
        .compile();

      const app = moduleRef.createNestApplication();
      await app.init();

      try {
        expect(app.get(DiscussionController)).toBeDefined();
        expect(app.get(DiscussionService)).toBeDefined();

        const doc = createSwaggerDocument(app);

        expect(doc.paths['/discussions']).toBeDefined();
        expect(doc.paths['/discussions/replies/{replyId}/vote']).toBeDefined();
        expect(doc.paths['/discussions/{id}']).toBeDefined();
        expect(doc.paths['/discussions/{id}/replies']).toBeDefined();
        expect(
          doc.paths['/discussions/{id}/best-answer/{replyId}'],
        ).toBeDefined();

        const createSchema = doc.components?.schemas?.CreateDiscussionDto as
          | { properties?: Record<string, { type?: string; nullable?: boolean }> }
          | undefined;
        expect(createSchema?.properties?.tryoutQuestionId?.type).toBe('number');
        expect(createSchema?.properties?.tryoutQuestionId?.nullable).toBe(true);
        expect(createSchema?.properties?.lessonId?.type).toBe('number');
        expect(createSchema?.properties?.lessonId?.nullable).toBe(true);
        expect(createSchema?.properties?.bountyCoins?.type).toBe('number');

        const replySchema = doc.components?.schemas?.CreateReplyDto as
          | { properties?: Record<string, { type?: string; nullable?: boolean }> }
          | undefined;
        expect(replySchema?.properties?.parentReplyId?.type).toBe('number');
        expect(replySchema?.properties?.parentReplyId?.nullable).toBe(true);

        const serializedProperties = JSON.stringify({
          CreateDiscussionDtoProperties: createSchema?.properties,
          CreateReplyDtoProperties: replySchema?.properties,
          QueryDiscussionParams: doc.paths['/discussions']?.get?.parameters,
        });
        expect(serializedProperties).not.toContain('"type":"object"');

        const queryParams = (doc.paths['/discussions']?.get?.parameters ??
          []) as Array<{ name: string; schema?: { type?: string } }>;
        const paramMap = new Map(queryParams.map((p) => [p.name, p.schema]));
        expect(paramMap.get('tryoutQuestionId')?.type).toBe('number');
        expect(paramMap.get('lessonId')?.type).toBe('number');
        expect(paramMap.get('isResolved')?.type).toBe('boolean');
        expect(paramMap.get('page')?.type).toBe('number');
        expect(paramMap.get('limit')?.type).toBe('number');
        expect(paramMap.get('search')?.type).toBe('string');
      } finally {
        await app.close();
      }
    });

    it('AppModule wires NotificationModule, DiscussionModule, and ChatModule cleanly with minimal mocked PrismaService', async () => {
      const minimalMockPrisma = {
        $connect: vi.fn(),
        $disconnect: vi.fn(),
        $transaction: vi.fn(),
        coinWallet: {},
        coinTransaction: {},
        coinPackage: {},
        membershipPlan: {},
      };

      const moduleRef = await Test.createTestingModule({
        imports: [AppModule],
      })
        .overrideProvider(PrismaService)
        .useValue(minimalMockPrisma)
        .compile();

      const app = moduleRef.createNestApplication();
      await app.init();

      try {
        expect(app.get(DiscussionController)).toBeDefined();
        expect(app.get(DiscussionService)).toBeDefined();
      } finally {
        await app.close();
      }
    });
  });
});
