import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Test, TestingModule } from '@nestjs/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Role } from '../generated/prisma/enums.js';
import type { AuthenticatedUser } from '../auth/decorators/current-user.decorator.js';
import { ChatGateway } from './chat.gateway.js';
import { ChatService } from './chat.service.js';

describe('ChatGateway', () => {
  let gateway: ChatGateway;
  let chatService: {
    createMessage: any;
  };
  let jwtService: {
    verifyAsync: any;
  };
  let configService: {
    get: any;
  };

  const createMockClient = (overrides: Record<string, unknown> = {}) => {
    const roomEmitter = { emit: vi.fn() };
    const data: { user?: AuthenticatedUser } = {};
    return {
      id: 'socket-1',
      handshake: {
        auth: {},
        headers: {},
      },
      data,
      join: vi.fn().mockResolvedValue(undefined),
      emit: vi.fn(),
      disconnect: vi.fn(),
      to: vi.fn().mockReturnValue(roomEmitter),
      _roomEmitter: roomEmitter,
      ...overrides,
    };
  };

  beforeEach(async () => {
    chatService = {
      createMessage: vi.fn(),
    };
    jwtService = {
      verifyAsync: vi.fn(),
    };
    configService = {
      get: vi.fn().mockReturnValue('custom_jwt_secret'),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ChatGateway,
        { provide: ChatService, useValue: chatService },
        { provide: JwtService, useValue: jwtService },
        { provide: ConfigService, useValue: configService },
      ],
    }).compile();

    gateway = module.get<ChatGateway>(ChatGateway);
  });

  it('should be defined', () => {
    expect(gateway).toBeDefined();
  });

  describe('handleConnection', () => {
    it('authenticates via handshake.auth.token (raw JWT), attaches user, and awaits join(GLOBAL)', async () => {
      const payload = {
        id: 1,
        uuid: 'u-1',
        username: 'budi',
        role: Role.USER,
      };
      jwtService.verifyAsync.mockResolvedValue(payload);
      const client = createMockClient({
        handshake: { auth: { token: 'raw-jwt-token' }, headers: {} },
      });

      await gateway.handleConnection(client as any);

      expect(jwtService.verifyAsync).toHaveBeenCalledWith('raw-jwt-token', {
        secret: 'custom_jwt_secret',
      });
      expect(client.data.user).toEqual(payload);
      expect(client.join).toHaveBeenCalledWith('GLOBAL');
      expect(client.disconnect).not.toHaveBeenCalled();
    });

    it('strips optional Bearer prefix from handshake.auth.token', async () => {
      const payload = {
        id: 2,
        uuid: 'u-2',
        username: 'ani',
        role: Role.ADMIN,
      };
      jwtService.verifyAsync.mockResolvedValue(payload);
      const client = createMockClient({
        handshake: { auth: { token: 'Bearer prefixed-jwt' }, headers: {} },
      });

      await gateway.handleConnection(client as any);

      expect(jwtService.verifyAsync).toHaveBeenCalledWith('prefixed-jwt', {
        secret: 'custom_jwt_secret',
      });
      expect(client.data.user).toEqual(payload);
      expect(client.join).toHaveBeenCalledWith('GLOBAL');
    });

    it('falls back to handshake.headers.authorization when auth.token is blank or Bearer-empty', async () => {
      configService.get.mockReturnValue(undefined);
      const payload = {
        id: 3,
        uuid: 'u-3',
        username: 'siti',
        role: Role.USER,
      };
      jwtService.verifyAsync.mockResolvedValue(payload);
      const client = createMockClient({
        handshake: {
          auth: { token: '   ' },
          headers: { authorization: 'Bearer header-jwt' },
        },
      });

      await gateway.handleConnection(client as any);

      expect(jwtService.verifyAsync).toHaveBeenCalledWith('header-jwt', {
        secret: 'belajar_kita_secret_jwt_key_2026',
      });
      expect(client.data.user).toEqual(payload);
      expect(client.join).toHaveBeenCalledWith('GLOBAL');

      jwtService.verifyAsync.mockClear();
      const clientBearerEmpty = createMockClient({
        handshake: {
          auth: { token: 'Bearer   ' },
          headers: { authorization: 'Bearer fallback-header-jwt' },
        },
      });

      await gateway.handleConnection(clientBearerEmpty as any);

      expect(jwtService.verifyAsync).toHaveBeenCalledWith(
        'fallback-header-jwt',
        { secret: 'belajar_kita_secret_jwt_key_2026' },
      );
      expect(clientBearerEmpty.data.user).toEqual(payload);
      expect(clientBearerEmpty.join).toHaveBeenCalledWith('GLOBAL');
    });

    it('skips re-verifying when socket middleware already authenticated client.data.user', async () => {
      const preAuthedClient = createMockClient({
        data: { user: { id: 9, uuid: 'u-9', username: 'pre', role: Role.USER } },
      });

      await gateway.handleConnection(preAuthedClient as any);

      expect(jwtService.verifyAsync).not.toHaveBeenCalled();
      expect(preAuthedClient.disconnect).not.toHaveBeenCalled();
    });

    it('emits error and disconnects when token is missing or Bearer-only', async () => {
      const clientMissing = createMockClient();
      await gateway.handleConnection(clientMissing as any);

      expect(clientMissing.emit).toHaveBeenCalledWith('error', {
        message: 'Token autentikasi tidak ditemukan',
      });
      expect(clientMissing.disconnect).toHaveBeenCalledWith(true);

      const clientBearerOnly = createMockClient({
        handshake: { auth: { token: 'Bearer   ' }, headers: {} },
      });
      await gateway.handleConnection(clientBearerOnly as any);

      expect(clientBearerOnly.emit).toHaveBeenCalledWith('error', {
        message: 'Token autentikasi tidak ditemukan',
      });
      expect(clientBearerOnly.disconnect).toHaveBeenCalledWith(true);
    });

    it('emits error and disconnects when JWT verification fails or payload is incomplete', async () => {
      jwtService.verifyAsync.mockRejectedValueOnce(new Error('jwt expired'));
      const clientExpired = createMockClient({
        handshake: { auth: { token: 'expired-jwt' }, headers: {} },
      });

      await gateway.handleConnection(clientExpired as any);

      expect(clientExpired.emit).toHaveBeenCalledWith('error', {
        message: 'Token tidak valid atau telah kedaluwarsa',
      });
      expect(clientExpired.disconnect).toHaveBeenCalledWith(true);

      jwtService.verifyAsync.mockResolvedValueOnce({ id: 1, uuid: 'u-1' });
      const clientIncomplete = createMockClient({
        handshake: { auth: { token: 'bad-payload-jwt' }, headers: {} },
      });

      await gateway.handleConnection(clientIncomplete as any);

      expect(clientIncomplete.emit).toHaveBeenCalledWith('error', {
        message: 'Token tidak valid atau telah kedaluwarsa',
      });
      expect(clientIncomplete.disconnect).toHaveBeenCalledWith(true);
    });

    it('emits error and disconnects when JWT contains an invalid role', async () => {
      jwtService.verifyAsync.mockResolvedValueOnce({
        id: 1,
        uuid: 'u-1',
        username: 'budi',
        role: 'SUPERADMIN',
      });
      const clientInvalidRole = createMockClient({
        handshake: { auth: { token: 'invalid-role-jwt' }, headers: {} },
      });

      await gateway.handleConnection(clientInvalidRole as any);

      expect(clientInvalidRole.emit).toHaveBeenCalledWith('error', {
        message: 'Token tidak valid atau telah kedaluwarsa',
      });
      expect(clientInvalidRole.disconnect).toHaveBeenCalledWith(true);
      expect(clientInvalidRole.join).not.toHaveBeenCalled();
    });
  });

  describe('afterInit Socket.IO auth middleware', () => {
    it('authenticates and joins GLOBAL pre-connect for valid JWT and rejects invalid JWT via next(Error)', async () => {
      let registeredMiddleware:
        | ((socket: any, next: (err?: Error) => void) => void)
        | undefined;
      const mockServer = {
        use: vi.fn((fn: any) => {
          registeredMiddleware = fn;
        }),
      };

      gateway.afterInit(mockServer as any);
      expect(mockServer.use).toHaveBeenCalledTimes(1);
      expect(registeredMiddleware).toBeDefined();

      // Valid token
      const validPayload = {
        id: 10,
        uuid: 'u-10',
        username: 'budi',
        role: Role.USER,
      };
      jwtService.verifyAsync.mockResolvedValueOnce(validPayload);
      const validClient = createMockClient({
        handshake: { auth: { token: 'valid-jwt' }, headers: {} },
      });
      await new Promise<void>((resolve, reject) => {
        registeredMiddleware!(validClient, (err?: Error) => {
          if (err) reject(err);
          else resolve();
        });
      });
      expect(validClient.data.user).toEqual(validPayload);
      expect(validClient.join).toHaveBeenCalledWith('GLOBAL');

      // Missing token -> next(Error) before connect
      const missingClient = createMockClient();
      const missingErr = await new Promise<Error | undefined>((resolve) => {
        registeredMiddleware!(missingClient, (err?: Error) => resolve(err));
      });
      expect(missingErr).toBeInstanceOf(Error);
      expect(missingErr?.message).toBe('Token autentikasi tidak ditemukan');
      expect(missingClient.join).not.toHaveBeenCalled();

      // Invalid token -> next(Error) before connect
      jwtService.verifyAsync.mockRejectedValueOnce(new Error('jwt expired'));
      const expiredClient = createMockClient({
        handshake: { auth: { token: 'expired' }, headers: {} },
      });
      const expiredErr = await new Promise<Error | undefined>((resolve) => {
        registeredMiddleware!(expiredClient, (err?: Error) => resolve(err));
      });
      expect(expiredErr).toBeInstanceOf(Error);
      expect(expiredErr?.message).toBe(
        'Token tidak valid atau telah kedaluwarsa',
      );
      expect(expiredClient.join).not.toHaveBeenCalled();
    });
  });

  describe('joinRoom', () => {
    it('rejects and disconnects unauthenticated client before async handleConnection completes', async () => {
      const client = createMockClient();

      const res = await gateway.handleJoinRoom(client as any, { room: 'UTBK' });

      expect(res).toEqual({
        status: 'error',
        message: 'Autentikasi WebSocket diperlukan',
      });
      expect(client.emit).toHaveBeenCalledWith('error', {
        message: 'Autentikasi WebSocket diperlukan',
      });
      expect(client.disconnect).toHaveBeenCalledWith(true);
      expect(client.join).not.toHaveBeenCalled();
    });

    it('joins normalized room, emits joinedRoom, and returns ok', async () => {
      const client = createMockClient({
        data: { user: { id: 1, uuid: 'u1', username: 'budi', role: Role.USER } },
      });

      const res = await gateway.handleJoinRoom(client as any, {
        room: '  utbk-SNBT  ',
      });

      expect(client.join).toHaveBeenCalledWith('utbk-SNBT');
      expect(client.emit).toHaveBeenCalledWith('joinedRoom', {
        room: 'utbk-SNBT',
      });
      expect(res).toEqual({ status: 'ok', room: 'utbk-SNBT' });
    });

    it('rejects non-string or overlong room names without joining', async () => {
      const client = createMockClient({
        data: { user: { id: 1, uuid: 'u1', username: 'budi', role: Role.USER } },
      });

      const badType = await gateway.handleJoinRoom(client as any, {
        room: 123 as any,
      });
      expect(badType.status).toBe('error');
      expect(client.join).not.toHaveBeenCalled();

      const tooLong = await gateway.handleJoinRoom(client as any, {
        room: 'a'.repeat(192),
      });
      expect(tooLong.status).toBe('error');
      expect(client.join).not.toHaveBeenCalled();
    });

    it('defaults to GLOBAL when payload is undefined', async () => {
      const client = createMockClient({
        data: { user: { id: 1, uuid: 'u1', username: 'budi', role: Role.USER } },
      });

      const res = await gateway.handleJoinRoom(client as any, undefined);

      expect(client.join).toHaveBeenCalledWith('GLOBAL');
      expect(client.emit).toHaveBeenCalledWith('joinedRoom', {
        room: 'GLOBAL',
      });
      expect(res).toEqual({ status: 'ok', room: 'GLOBAL' });
    });
  });

  describe('sendMessage', () => {
    it('persists via ChatService and broadcasts newMessage once to target room', async () => {
      const serverEmit = vi.fn();
      const serverTo = vi.fn().mockReturnValue({ emit: serverEmit });
      gateway.server = { to: serverTo } as any;

      const created = {
        id: 15,
        uuid: 'msg-15',
        room: 'UTBK',
        message: 'Halo semua',
        senderId: 1,
        replyToId: null,
        createdAt: new Date(),
        sender: {
          id: 1,
          uuid: 'u1',
          username: 'budi',
          role: Role.USER,
          profile: null,
        },
        replyTo: null,
      };
      chatService.createMessage.mockResolvedValue(created);

      const client = createMockClient({
        data: { user: { id: 1, uuid: 'u1', username: 'budi', role: Role.USER } },
      });

      const res = await gateway.handleSendMessage(client as any, {
        room: ' UTBK ',
        message: '  Halo semua  ',
      });

      expect(chatService.createMessage).toHaveBeenCalledWith(1, {
        room: 'UTBK',
        message: 'Halo semua',
        replyToId: null,
      });
      expect(serverTo).toHaveBeenCalledTimes(1);
      expect(serverTo).toHaveBeenCalledWith('UTBK');
      expect(serverEmit).toHaveBeenCalledTimes(1);
      expect(serverEmit).toHaveBeenCalledWith('newMessage', created);
      expect(res).toEqual({ status: 'ok', data: created });
    });

    it('rejects unauthenticated or malformed sendMessage payloads without broadcasting', async () => {
      const serverEmit = vi.fn();
      gateway.server = { to: vi.fn().mockReturnValue({ emit: serverEmit }) } as any;

      const unauthClient = createMockClient();
      const unauthRes = await gateway.handleSendMessage(unauthClient as any, {
        message: 'Halo',
      });
      expect(unauthRes.status).toBe('error');
      expect(unauthClient.disconnect).toHaveBeenCalledWith(true);

      const authClient = createMockClient({
        data: { user: { id: 1, uuid: 'u1', username: 'budi', role: Role.USER } },
      });

      const blankRes = await gateway.handleSendMessage(authClient as any, {
        message: '   ',
      });
      expect(blankRes).toEqual({
        status: 'error',
        message: 'Pesan chat tidak boleh kosong',
      });

      const badReplyRes = await gateway.handleSendMessage(authClient as any, {
        message: 'Halo',
        replyToId: -1,
      });
      expect(badReplyRes.status).toBe('error');

      const nullPayloadRes = await gateway.handleSendMessage(
        authClient as any,
        null as any,
      );
      expect(nullPayloadRes).toEqual({
        status: 'error',
        message: 'Payload sendMessage tidak valid',
      });

      const arrayPayloadRes = await gateway.handleSendMessage(
        authClient as any,
        [] as any,
      );
      expect(arrayPayloadRes).toEqual({
        status: 'error',
        message: 'Payload sendMessage tidak valid',
      });

      const floatReplyRes = await gateway.handleSendMessage(authClient as any, {
        message: 'Halo',
        replyToId: 1.5,
      });
      expect(floatReplyRes).toEqual({
        status: 'error',
        message: 'replyToId harus berupa bilangan bulat positif',
      });

      expect(chatService.createMessage).not.toHaveBeenCalled();
      expect(serverEmit).not.toHaveBeenCalled();
    });

    it('catches ChatService errors, emits error event, and does not broadcast newMessage', async () => {
      const serverEmit = vi.fn();
      gateway.server = { to: vi.fn().mockReturnValue({ emit: serverEmit }) } as any;
      chatService.createMessage.mockRejectedValue(
        new Error('Pesan yang dibalas tidak ditemukan'),
      );

      const client = createMockClient({
        data: { user: { id: 1, uuid: 'u1', username: 'budi', role: Role.USER } },
      });

      const res = await gateway.handleSendMessage(client as any, {
        message: 'Balasan',
        replyToId: 999,
      });

      expect(client.emit).toHaveBeenCalledWith('error', {
        message: 'Pesan yang dibalas tidak ditemukan',
      });
      expect(res).toEqual({
        status: 'error',
        message: 'Pesan yang dibalas tidak ditemukan',
      });
      expect(serverEmit).not.toHaveBeenCalled();
    });
  });

  describe('typing', () => {
    it('broadcasts userTyping to room excluding sender', () => {
      const client = createMockClient({
        data: { user: { id: 5, uuid: 'u-5', username: 'rani', role: Role.USER } },
      });

      const res = gateway.handleTyping(client as any, {
        room: '  UTBK  ',
        isTyping: false,
      });

      expect(client.to).toHaveBeenCalledWith('UTBK');
      expect(client._roomEmitter.emit).toHaveBeenCalledWith('userTyping', {
        userId: 5,
        uuid: 'u-5',
        username: 'rani',
        room: 'UTBK',
        isTyping: false,
      });
      expect(res).toEqual({ status: 'ok', room: 'UTBK', isTyping: false });
    });

    it('defaults room to GLOBAL and isTyping to true when omitted', () => {
      const client = createMockClient({
        data: { user: { id: 5, uuid: 'u-5', username: 'rani', role: Role.USER } },
      });

      const res = gateway.handleTyping(client as any, {});

      expect(client.to).toHaveBeenCalledWith('GLOBAL');
      expect(client._roomEmitter.emit).toHaveBeenCalledWith('userTyping', {
        userId: 5,
        uuid: 'u-5',
        username: 'rani',
        room: 'GLOBAL',
        isTyping: true,
      });
      expect(res).toEqual({ status: 'ok', room: 'GLOBAL', isTyping: true });
    });

    it('disconnects unauthenticated client and rejects invalid isTyping', () => {
      const unauthClient = createMockClient();
      const unauthRes = gateway.handleTyping(unauthClient as any, {});
      expect(unauthRes.status).toBe('error');
      expect(unauthClient.disconnect).toHaveBeenCalledWith(true);

      const authClient = createMockClient({
        data: { user: { id: 5, uuid: 'u-5', username: 'rani', role: Role.USER } },
      });
      const invalidRes = gateway.handleTyping(authClient as any, {
        isTyping: 'yes' as any,
      });
      expect(invalidRes.status).toBe('error');
      expect(authClient.to).not.toHaveBeenCalled();
    });
  });

  describe('emit helpers safety when server is undefined', () => {
    it('no-ops safely when server is undefined', () => {
      gateway.server = undefined;

      expect(() =>
        gateway.emitNewMessage('GLOBAL', { id: 1 }),
      ).not.toThrow();
      expect(() =>
        gateway.emitMessageDeleted('GLOBAL', {
          id: 1,
          uuid: 'msg-1',
          room: 'GLOBAL',
        }),
      ).not.toThrow();
    });

    it('emits messageDeleted to normalized room when server is available', () => {
      const serverEmit = vi.fn();
      const serverTo = vi.fn().mockReturnValue({ emit: serverEmit });
      gateway.server = { to: serverTo } as any;

      const payload = { id: 9, uuid: 'msg-9', room: 'UTBK' };
      gateway.emitMessageDeleted('  UTBK  ', payload);

      expect(serverTo).toHaveBeenCalledWith('UTBK');
      expect(serverEmit).toHaveBeenCalledWith('messageDeleted', payload);
    });
  });
});
