import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import {
  ConnectedSocket,
  MessageBody,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
  type OnGatewayConnection,
  type OnGatewayInit,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import type { AuthenticatedUser } from '../auth/decorators/current-user.decorator.js';
import { getDynamicCorsOptions } from '../common/utils/cors.util.js';
import { Role } from '../generated/prisma/enums.js';
import { ChatService } from './chat.service.js';
import {
  DEFAULT_CHAT_ROOM,
  MAX_CHAT_ROOM_LENGTH,
  normalizeChatRoom,
  type ChatMessageDeletedPayload,
} from './chat.utils.js';

interface JoinRoomPayload {
  room?: unknown;
}

interface SendMessageWsPayload {
  room?: unknown;
  message?: unknown;
  replyToId?: unknown;
}

interface TypingPayload {
  room?: unknown;
  isTyping?: unknown;
}

const VALID_ROLES = new Set<string>([Role.USER, Role.ADMIN]);

@WebSocketGateway({ namespace: '/chat', cors: getDynamicCorsOptions() })
export class ChatGateway implements OnGatewayInit, OnGatewayConnection {
  @WebSocketServer()
  server?: Server;

  constructor(
    private readonly chatService: ChatService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  afterInit(server: Server): void {
    server.use((socket, next) => {
      void this.authenticateSocket(socket)
        .then(async (result) => {
          if (!result.ok) {
            next(new Error(result.message));
            return;
          }

          await socket.join(DEFAULT_CHAT_ROOM);
          next();
        })
        .catch(() => {
          next(new Error('Token tidak valid atau telah kedaluwarsa'));
        });
    });
  }

  async handleConnection(client: Socket): Promise<void> {
    if (client.data?.user && typeof client.data.user.id === 'number') {
      return;
    }

    const result = await this.authenticateSocket(client);
    if (!result.ok) {
      client.emit('error', { message: result.message });
      client.disconnect(true);
      return;
    }

    await client.join(DEFAULT_CHAT_ROOM);
  }

  private async authenticateSocket(
    client: Socket,
  ): Promise<{ ok: true } | { ok: false; message: string }> {
    const token = this.extractToken(client);
    if (!token) {
      return { ok: false, message: 'Token autentikasi tidak ditemukan' };
    }

    try {
      const secret =
        this.configService.get<string>('JWT_SECRET') ??
        'belajar_kita_secret_jwt_key_2026';

      const payload = await this.jwtService.verifyAsync<
        Partial<AuthenticatedUser>
      >(token, { secret });

      if (
        typeof payload?.id !== 'number' ||
        typeof payload?.uuid !== 'string' ||
        typeof payload?.username !== 'string' ||
        typeof payload?.role !== 'string' ||
        !VALID_ROLES.has(payload.role)
      ) {
        return {
          ok: false,
          message: 'Token tidak valid atau telah kedaluwarsa',
        };
      }

      const authenticatedUser: AuthenticatedUser = {
        id: payload.id,
        uuid: payload.uuid,
        username: payload.username,
        role: payload.role,
      };

      client.data = {
        ...client.data,
        user: authenticatedUser,
      };

      return { ok: true };
    } catch {
      return {
        ok: false,
        message: 'Token tidak valid atau telah kedaluwarsa',
      };
    }
  }

  @SubscribeMessage('joinRoom')
  async handleJoinRoom(
    @ConnectedSocket() client: Socket,
    @MessageBody() payload: JoinRoomPayload | undefined,
  ) {
    const user = this.getAuthenticatedUser(client);
    if (!user) {
      return { status: 'error', message: 'Autentikasi WebSocket diperlukan' };
    }

    if (
      payload !== undefined &&
      payload !== null &&
      (typeof payload !== 'object' || Array.isArray(payload))
    ) {
      const message = 'Payload joinRoom tidak valid';
      client.emit('error', { message });
      return { status: 'error', message };
    }

    if (
      payload?.room !== undefined &&
      payload?.room !== null &&
      typeof payload.room !== 'string'
    ) {
      const message = 'Nama room harus berupa string';
      client.emit('error', { message });
      return { status: 'error', message };
    }

    const room = normalizeChatRoom(payload?.room);
    if (room.length > MAX_CHAT_ROOM_LENGTH) {
      const message = `Nama room maksimal ${MAX_CHAT_ROOM_LENGTH} karakter`;
      client.emit('error', { message });
      return { status: 'error', message };
    }

    await client.join(room);
    client.emit('joinedRoom', { room });
    return { status: 'ok', room };
  }

  @SubscribeMessage('sendMessage')
  async handleSendMessage(
    @ConnectedSocket() client: Socket,
    @MessageBody() payload: SendMessageWsPayload | undefined,
  ) {
    const user = this.getAuthenticatedUser(client);
    if (!user) {
      return { status: 'error', message: 'Autentikasi WebSocket diperlukan' };
    }

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      const message = 'Payload sendMessage tidak valid';
      client.emit('error', { message });
      return { status: 'error', message };
    }

    if (
      payload.room !== undefined &&
      payload.room !== null &&
      typeof payload.room !== 'string'
    ) {
      const message = 'Nama room harus berupa string';
      client.emit('error', { message });
      return { status: 'error', message };
    }

    const room = normalizeChatRoom(payload.room);
    if (room.length > MAX_CHAT_ROOM_LENGTH) {
      const message = `Nama room maksimal ${MAX_CHAT_ROOM_LENGTH} karakter`;
      client.emit('error', { message });
      return { status: 'error', message };
    }

    if (
      typeof payload.message !== 'string' ||
      payload.message.trim().length === 0
    ) {
      const message = 'Pesan chat tidak boleh kosong';
      client.emit('error', { message });
      return { status: 'error', message };
    }

    if (
      payload.replyToId !== undefined &&
      payload.replyToId !== null &&
      (typeof payload.replyToId !== 'number' ||
        !Number.isInteger(payload.replyToId) ||
        payload.replyToId < 1)
    ) {
      const message = 'replyToId harus berupa bilangan bulat positif';
      client.emit('error', { message });
      return { status: 'error', message };
    }

    try {
      const created = await this.chatService.createMessage(user.id, {
        room,
        message: payload.message.trim(),
        replyToId: payload.replyToId ?? null,
      });

      this.emitNewMessage(created.room, created);
      return { status: 'ok', data: created };
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Gagal mengirim pesan chat';
      client.emit('error', { message });
      return { status: 'error', message };
    }
  }

  @SubscribeMessage('typing')
  handleTyping(
    @ConnectedSocket() client: Socket,
    @MessageBody() payload: TypingPayload | undefined,
  ) {
    const user = this.getAuthenticatedUser(client);
    if (!user) {
      return { status: 'error', message: 'Autentikasi WebSocket diperlukan' };
    }

    if (
      payload !== undefined &&
      payload !== null &&
      (typeof payload !== 'object' || Array.isArray(payload))
    ) {
      const message = 'Payload typing tidak valid';
      client.emit('error', { message });
      return { status: 'error', message };
    }

    if (
      payload?.room !== undefined &&
      payload?.room !== null &&
      typeof payload.room !== 'string'
    ) {
      const message = 'Nama room harus berupa string';
      client.emit('error', { message });
      return { status: 'error', message };
    }

    const room = normalizeChatRoom(payload?.room);
    if (room.length > MAX_CHAT_ROOM_LENGTH) {
      const message = `Nama room maksimal ${MAX_CHAT_ROOM_LENGTH} karakter`;
      client.emit('error', { message });
      return { status: 'error', message };
    }

    if (
      payload?.isTyping !== undefined &&
      typeof payload.isTyping !== 'boolean'
    ) {
      const message = 'isTyping harus berupa boolean';
      client.emit('error', { message });
      return { status: 'error', message };
    }

    const isTyping = payload?.isTyping ?? true;

    client.to(room).emit('userTyping', {
      userId: user.id,
      uuid: user.uuid,
      username: user.username,
      room,
      isTyping,
    });

    return { status: 'ok', room, isTyping };
  }

  emitNewMessage(room: string, payload: unknown): void {
    if (!this.server) {
      return;
    }

    this.server.to(normalizeChatRoom(room)).emit('newMessage', payload);
  }

  emitMessageDeleted(room: string, payload: ChatMessageDeletedPayload): void {
    if (!this.server) {
      return;
    }

    this.server.to(normalizeChatRoom(room)).emit('messageDeleted', payload);
  }

  private getAuthenticatedUser(client: Socket): AuthenticatedUser | null {
    const user = client.data?.user as AuthenticatedUser | undefined;
    if (!user || typeof user.id !== 'number') {
      client.emit('error', { message: 'Autentikasi WebSocket diperlukan' });
      client.disconnect(true);
      return null;
    }

    return user;
  }

  private extractToken(client: Socket): string | undefined {
    const authToken = client.handshake?.auth?.token;
    if (typeof authToken === 'string') {
      const trimmed = authToken.trim();
      if (trimmed.length > 0) {
        if (/^Bearer(?:\s+|$)/i.test(trimmed)) {
          const stripped = trimmed.replace(/^Bearer(?:\s+|$)/i, '').trim();
          if (stripped.length > 0) {
            return stripped;
          }
        } else {
          return trimmed;
        }
      }
    }

    const authHeader = client.handshake?.headers?.authorization;
    if (typeof authHeader === 'string') {
      const match = /^Bearer\s+(.+)$/i.exec(authHeader.trim());
      if (match?.[1]) {
        const token = match[1].trim();
        return token.length > 0 ? token : undefined;
      }
    }

    return undefined;
  }
}
