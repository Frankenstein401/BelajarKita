import { BadRequestException, ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Test, TestingModule } from '@nestjs/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { AuthenticatedUser } from '../auth/decorators/current-user.decorator.js';
import { Role } from '../generated/prisma/enums.js';
import { ChatController } from './chat.controller.js';
import { ChatGateway } from './chat.gateway.js';
import { ChatModule } from './chat.module.js';
import { ChatService } from './chat.service.js';
import { createSwaggerDocument } from '../common/utils/swagger.util.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { QueryChatMessagesDto } from './dto/query-chat-messages.dto.js';
import { SendChatMessageDto } from './dto/send-chat-message.dto.js';

describe('ChatController', () => {
  let controller: ChatController;
  let chatService: {
    getMessages: any;
    createMessage: any;
    deleteMessage: any;
  };
  let chatGateway: {
    emitNewMessage: any;
    emitMessageDeleted: any;
  };

  beforeEach(async () => {
    chatService = {
      getMessages: vi.fn(),
      createMessage: vi.fn(),
      deleteMessage: vi.fn(),
    };

    chatGateway = {
      emitNewMessage: vi.fn(),
      emitMessageDeleted: vi.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [ChatController],
      providers: [
        { provide: ChatService, useValue: chatService },
        { provide: ChatGateway, useValue: chatGateway },
        { provide: JwtService, useValue: { verifyAsync: vi.fn() } },
        {
          provide: ConfigService,
          useValue: { get: vi.fn().mockReturnValue('test_secret') },
        },
      ],
    }).compile();

    controller = module.get<ChatController>(ChatController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('getMessages delegates query DTO to ChatService', async () => {
    const mockResponse = { room: 'GLOBAL', data: [], hasMore: false };
    chatService.getMessages.mockResolvedValue(mockResponse);

    const query: QueryChatMessagesDto = { room: 'GLOBAL', limit: 20, beforeId: 50 };
    const result = await controller.getMessages(query);

    expect(chatService.getMessages).toHaveBeenCalledWith(query);
    expect(result).toEqual(mockResponse);
  });

  it('sendMessage persists via ChatService and emits newMessage once via ChatGateway', async () => {
    const created = {
      id: 1,
      uuid: 'msg-1',
      room: 'UTBK',
      message: 'Semangat belajar!',
      senderId: 10,
      replyToId: null,
      createdAt: new Date(),
      sender: {
        id: 10,
        uuid: 'u-10',
        username: 'budi',
        role: Role.USER,
        profile: null,
      },
      replyTo: null,
    };
    chatService.createMessage.mockResolvedValue(created);

    const dto: SendChatMessageDto = { room: 'UTBK', message: 'Semangat belajar!' };
    const result = await controller.sendMessage(10, dto);

    expect(chatService.createMessage).toHaveBeenCalledWith(10, dto);
    expect(chatGateway.emitNewMessage).toHaveBeenCalledTimes(1);
    expect(chatGateway.emitNewMessage).toHaveBeenCalledWith('UTBK', created);
    expect(result).toEqual(created);
  });

  it('deleteMessage soft-deletes via ChatService, emits messageDeleted once, and returns confirmation', async () => {
    const user: AuthenticatedUser = {
      id: 10,
      uuid: 'u-10',
      username: 'budi',
      role: Role.USER,
    };
    const deleted = { id: 5, uuid: 'msg-5', room: 'GLOBAL' };
    chatService.deleteMessage.mockResolvedValue(deleted);

    const result = await controller.deleteMessage(5, user);

    expect(chatService.deleteMessage).toHaveBeenCalledWith(5, user);
    expect(chatGateway.emitMessageDeleted).toHaveBeenCalledTimes(1);
    expect(chatGateway.emitMessageDeleted).toHaveBeenCalledWith('GLOBAL', deleted);
    expect(result).toEqual({
      message: 'Pesan chat berhasil dihapus',
      id: 5,
      uuid: 'msg-5',
      room: 'GLOBAL',
    });
  });

  describe('DTO ValidationPipe contracts', () => {
    const validationPipe = new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    });

    it('transforms blank QueryChatMessagesDto query strings to defaults', async () => {
      const parsed = (await validationPipe.transform(
        { room: '', limit: '', beforeId: '' },
        { type: 'query', metatype: QueryChatMessagesDto },
      )) as QueryChatMessagesDto;

      expect(parsed.room).toBe('GLOBAL');
      expect(parsed.limit).toBe(50);
      expect(parsed.beforeId).toBeUndefined();
    });

    it('parses valid QueryChatMessagesDto query strings and preserves room case', async () => {
      const parsed = (await validationPipe.transform(
        { room: '  utbk-SNBT  ', limit: '25', beforeId: '10' },
        { type: 'query', metatype: QueryChatMessagesDto },
      )) as QueryChatMessagesDto;

      expect(parsed.room).toBe('utbk-SNBT');
      expect(parsed.limit).toBe(25);
      expect(parsed.beforeId).toBe(10);
    });

    it('rejects invalid QueryChatMessagesDto values (booleans, arrays, out-of-range, unknown keys)', async () => {
      await expect(
        validationPipe.transform(
          { limit: '0' },
          { type: 'query', metatype: QueryChatMessagesDto },
        ),
      ).rejects.toThrow(BadRequestException);

      await expect(
        validationPipe.transform(
          { limit: '101' },
          { type: 'query', metatype: QueryChatMessagesDto },
        ),
      ).rejects.toThrow(BadRequestException);

      await expect(
        validationPipe.transform(
          { limit: true },
          { type: 'query', metatype: QueryChatMessagesDto },
        ),
      ).rejects.toThrow(BadRequestException);

      await expect(
        validationPipe.transform(
          { beforeId: ['5'] },
          { type: 'query', metatype: QueryChatMessagesDto },
        ),
      ).rejects.toThrow(BadRequestException);

      await expect(
        validationPipe.transform(
          { room: 'a'.repeat(192) },
          { type: 'query', metatype: QueryChatMessagesDto },
        ),
      ).rejects.toThrow(BadRequestException);

      await expect(
        validationPipe.transform(
          { unknownParam: 'x' },
          { type: 'query', metatype: QueryChatMessagesDto },
        ),
      ).rejects.toThrow(BadRequestException);

      await expect(
        validationPipe.transform(
          { limit: 'abc' },
          { type: 'query', metatype: QueryChatMessagesDto },
        ),
      ).rejects.toThrow(BadRequestException);

      await expect(
        validationPipe.transform(
          { beforeId: '1.5' },
          { type: 'query', metatype: QueryChatMessagesDto },
        ),
      ).rejects.toThrow(BadRequestException);

      await expect(
        validationPipe.transform(
          { room: ['a', 'b'] },
          { type: 'query', metatype: QueryChatMessagesDto },
        ),
      ).rejects.toThrow(BadRequestException);

      await expect(
        validationPipe.transform(
          { beforeId: '2147483648' },
          { type: 'query', metatype: QueryChatMessagesDto },
        ),
      ).rejects.toThrow(BadRequestException);
    });

    it('accepts valid SendChatMessageDto including replyToId: null and trims message/room', async () => {
      const parsed = (await validationPipe.transform(
        { room: '  Tryout-1 ', message: '  Halo semua  ', replyToId: null },
        { type: 'body', metatype: SendChatMessageDto },
      )) as SendChatMessageDto;

      expect(parsed.room).toBe('Tryout-1');
      expect(parsed.message).toBe('Halo semua');
      expect(parsed.replyToId).toBeNull();
    });

    it('rejects whitespace-only message and invalid replyToId types on SendChatMessageDto', async () => {
      await expect(
        validationPipe.transform(
          { message: '   ' },
          { type: 'body', metatype: SendChatMessageDto },
        ),
      ).rejects.toThrow(BadRequestException);

      await expect(
        validationPipe.transform(
          { message: 'Halo', replyToId: true },
          { type: 'body', metatype: SendChatMessageDto },
        ),
      ).rejects.toThrow(BadRequestException);

      await expect(
        validationPipe.transform(
          { message: 'Halo', replyToId: '5' },
          { type: 'body', metatype: SendChatMessageDto },
        ),
      ).rejects.toThrow(BadRequestException);

      await expect(
        validationPipe.transform(
          { message: 'Halo', replyToId: 0 },
          { type: 'body', metatype: SendChatMessageDto },
        ),
      ).rejects.toThrow(BadRequestException);

      await expect(
        validationPipe.transform(
          { message: 'Halo', replyToId: 1.5 },
          { type: 'body', metatype: SendChatMessageDto },
        ),
      ).rejects.toThrow(BadRequestException);

      await expect(
        validationPipe.transform(
          { message: 'Halo', unknownField: 'forbidden' },
          { type: 'body', metatype: SendChatMessageDto },
        ),
      ).rejects.toThrow(BadRequestException);

      await expect(
        validationPipe.transform(
          { message: 'Halo', replyToId: 2_147_483_648 },
          { type: 'body', metatype: SendChatMessageDto },
        ),
      ).rejects.toThrow(BadRequestException);
    });
  });

  describe('ChatModule DI wiring', () => {
    it('compiles and initializes cleanly with mocked PrismaService without running onModuleInit queries', async () => {
      const mockPrisma = {
        $connect: vi.fn(),
        $disconnect: vi.fn(),
      };

      const moduleRef = await Test.createTestingModule({
        imports: [ChatModule],
      })
        .overrideProvider(PrismaService)
        .useValue(mockPrisma)
        .compile();

      await moduleRef.init();

      expect(moduleRef.get(ChatController)).toBeDefined();
      expect(moduleRef.get(ChatService)).toBeDefined();
      expect(moduleRef.get(ChatGateway)).toBeDefined();

      await moduleRef.close();
    });

    it('emits OpenAPI schema for SendChatMessageDto.replyToId with type number and nullable true', async () => {
      const mockPrisma = {
        $connect: vi.fn(),
        $disconnect: vi.fn(),
      };

      const moduleRef = await Test.createTestingModule({
        imports: [ChatModule],
      })
        .overrideProvider(PrismaService)
        .useValue(mockPrisma)
        .compile();

      const app = moduleRef.createNestApplication();
      await app.init();

      try {
        const doc = createSwaggerDocument(app);
        const schema = doc.components?.schemas?.SendChatMessageDto as
          | {
              properties?: Record<
                string,
                { type?: string; nullable?: boolean; minimum?: number }
              >;
            }
          | undefined;

        expect(schema?.properties?.replyToId).toBeDefined();
        expect(schema?.properties?.replyToId?.type).toBe('number');
        expect(schema?.properties?.replyToId?.nullable).toBe(true);
        expect(schema?.properties?.replyToId?.minimum).toBe(1);
      } finally {
        await app.close();
      }
    });
  });
});
