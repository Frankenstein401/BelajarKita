import {
  describe,
  it,
  expect,
  beforeAll,
  afterAll,
  beforeEach,
  afterEach,
} from 'vitest';
import { INestApplication } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import request from 'supertest';
import { io, Socket } from 'socket.io-client';
import { createTestApp } from '../helpers/test-app.helper.js';
import {
  createTestToken,
  createAdminToken,
  TEST_JWT_SECRET,
} from '../helpers/auth.helper.js';
import { Role } from '../../src/generated/prisma/enums.js';

interface MockChatRow {
  id: number;
  uuid: string;
  senderId: number;
  room: string;
  message: string;
  replyToId: number | null;
  createdAt: Date;
  deletedAt: Date | null;
}

describe('Global Chat E2E Suite — REST + Socket.IO (Tiers 1-4)', () => {
  let app: INestApplication;
  let wsUrl: string;
  let studentOneToken: string;
  let studentTwoToken: string;
  let adminToken: string;
  let activeSockets: Socket[] = [];

  let messages: MockChatRow[];
  let nextMessageId: number;

  const users = new Map<number, any>([
    [
      1,
      {
        id: 1,
        uuid: '00000000-0000-0000-0000-000000000001',
        username: 'student_one',
        role: Role.USER,
        profile: {
          fullName: 'Student One',
          avatarUrl: 'https://cdn.example.com/1.png',
          reputationPoints: 15,
        },
      },
    ],
    [
      2,
      {
        id: 2,
        uuid: '00000000-0000-0000-0000-000000000002',
        username: 'student_two',
        role: Role.USER,
        profile: {
          fullName: 'Student Two',
          avatarUrl: null,
          reputationPoints: 30,
        },
      },
    ],
    [
      999,
      {
        id: 999,
        uuid: '00000000-0000-0000-0000-000000000999',
        username: 'admin_user',
        role: Role.ADMIN,
        profile: {
          fullName: 'Admin BelajarKita',
          avatarUrl: null,
          reputationPoints: 100,
        },
      },
    ],
  ]);

  function resetState() {
    messages = [];
    nextMessageId = 1;
  }

  function formatSender(userId: number) {
    const u = users.get(userId);
    return {
      id: u.id,
      uuid: u.uuid,
      username: u.username,
      role: u.role,
      profile: u.profile ? { ...u.profile } : null,
    };
  }

  function formatRowWithSelect(row: MockChatRow) {
    const parent =
      row.replyToId !== null
        ? messages.find((m) => m.id === row.replyToId) ?? null
        : null;

    return {
      id: row.id,
      uuid: row.uuid,
      room: row.room,
      message: row.message,
      senderId: row.senderId,
      replyToId: row.replyToId,
      createdAt: row.createdAt,
      sender: formatSender(row.senderId),
      replyTo: parent
        ? {
            id: parent.id,
            uuid: parent.uuid,
            message: parent.message,
            deletedAt: parent.deletedAt,
            sender: formatSender(parent.senderId),
          }
        : null,
    };
  }

  function createStatefulMockPrisma() {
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
      globalChatMessage: {
        findMany: async ({ where, take = 50, orderBy }: any) => {
          let rows = messages.filter((m) => {
            if (where?.room !== undefined && m.room !== where.room) return false;
            if (where?.deletedAt === null && m.deletedAt !== null) return false;
            if (where?.id?.lt !== undefined && !(m.id < where.id.lt)) {
              return false;
            }
            return true;
          });
          if (orderBy?.id === 'desc') {
            rows = [...rows].sort((a, b) => b.id - a.id);
          }
          return rows.slice(0, take).map(formatRowWithSelect);
        },
        findFirst: async ({ where, select }: any) => {
          const found = messages.find((m) => {
            if (where?.id !== undefined && m.id !== where.id) return false;
            if (where?.deletedAt === null && m.deletedAt !== null) return false;
            return true;
          });
          if (!found) return null;
          if (select?.id && Object.keys(select).length === 1) {
            return { id: found.id };
          }
          return {
            id: found.id,
            uuid: found.uuid,
            room: found.room,
            senderId: found.senderId,
          };
        },
        create: async ({ data }: any) => {
          const id = nextMessageId++;
          const row: MockChatRow = {
            id,
            uuid: `00000000-0000-0000-0000-400000000${String(id).padStart(3, '0')}`,
            senderId: data.senderId,
            room: data.room ?? 'GLOBAL',
            message: data.message,
            replyToId: data.replyToId ?? null,
            createdAt: new Date(Date.UTC(2026, 0, 1, 0, 0, id)),
            deletedAt: null,
          };
          messages.push(row);
          return formatRowWithSelect(row);
        },
        update: async ({ where, data }: any) => {
          const found = messages.find((m) => m.id === where?.id);
          if (!found) throw new Error('Message not found');
          Object.assign(found, data);
          return { ...found };
        },
      },
    };
    return mock;
  }

  function trackSocket(socket: Socket): Socket {
    activeSockets.push(socket);
    return socket;
  }

  async function connectClient(options: {
    auth?: Record<string, any>;
    extraHeaders?: Record<string, string>;
    room?: string;
  }): Promise<Socket> {
    const socket = trackSocket(
      io(wsUrl, {
        transports: ['websocket'],
        reconnection: false,
        auth: options.auth,
        extraHeaders: options.extraHeaders,
      }),
    );

    await new Promise<void>((resolve, reject) => {
      const timer = setTimeout(() => {
        reject(new Error('Socket connect timeout'));
      }, 4000);
      socket.once('connect', () => {
        clearTimeout(timer);
        resolve();
      });
      socket.once('connect_error', (err) => {
        clearTimeout(timer);
        reject(err);
      });
    });

    // Wait briefly for async handleConnection JWT verify + GLOBAL join, then verify with joinRoom ack
    await new Promise<void>((resolve) => setTimeout(resolve, 20));
    const room = options.room ?? 'GLOBAL';
    const ack = await socket.emitWithAck('joinRoom', { room });
    expect(ack).toEqual({ status: 'ok', room });
    return socket;
  }

  function waitForEvent<T = any>(
    socket: Socket,
    event: string,
    timeoutMs = 3000,
  ): Promise<T> {
    return new Promise<T>((resolve, reject) => {
      const timer = setTimeout(() => {
        reject(new Error(`Timed out waiting for event "${event}"`));
      }, timeoutMs);
      socket.once(event, (payload: T) => {
        clearTimeout(timer);
        resolve(payload);
      });
    });
  }

  beforeAll(async () => {
    resetState();
    const testApp = await createTestApp({
      mockPrisma: createStatefulMockPrisma(),
      enableCors: true,
      listen: true,
    });
    app = testApp.app;
    const address = app.getHttpServer().address();
    const port = typeof address === 'object' && address ? address.port : 0;
    wsUrl = `http://127.0.0.1:${port}/chat`;

    studentOneToken = createTestToken({
      id: 1,
      uuid: '00000000-0000-0000-0000-000000000001',
      username: 'student_one',
      role: Role.USER,
    });
    studentTwoToken = createTestToken({
      id: 2,
      uuid: '00000000-0000-0000-0000-000000000002',
      username: 'student_two',
      role: Role.USER,
    });
    adminToken = createAdminToken({
      id: 999,
      uuid: '00000000-0000-0000-0000-000000000999',
      username: 'admin_user',
    });
  });

  beforeEach(() => {
    resetState();
  });

  afterEach(() => {
    for (const s of activeSockets) {
      if (s.connected) {
        s.disconnect();
      } else {
        s.close();
      }
    }
    activeSockets = [];
  });

  afterAll(async () => {
    await app.close();
  });

  describe('Tier 1 — Happy Path REST + Socket.IO Feature Coverage', () => {
    it('GET /chat/messages defaults to GLOBAL, returns ascending id order, and supports beforeId cursor pagination with hasMore', async () => {
      for (let i = 1; i <= 5; i++) {
        await request(app.getHttpServer())
          .post('/chat/messages')
          .set('Authorization', `Bearer ${studentOneToken}`)
          .send({ message: `Msg ${i}` })
          .expect(201);
      }

      const page1 = await request(app.getHttpServer())
        .get('/chat/messages?limit=3')
        .set('Authorization', `Bearer ${studentTwoToken}`)
        .expect(200);

      expect(page1.body.room).toBe('GLOBAL');
      expect(page1.body.hasMore).toBe(true);
      expect(page1.body.data.map((m: any) => m.message)).toEqual([
        'Msg 3',
        'Msg 4',
        'Msg 5',
      ]);

      const oldestInPage1 = page1.body.data[0].id;
      const page2 = await request(app.getHttpServer())
        .get(`/chat/messages?limit=3&beforeId=${oldestInPage1}`)
        .set('Authorization', `Bearer ${studentTwoToken}`)
        .expect(200);

      expect(page2.body.hasMore).toBe(false);
      expect(page2.body.data.map((m: any) => m.message)).toEqual([
        'Msg 1',
        'Msg 2',
      ]);
    });

    it('supports arbitrary room names preserving case and isolates room histories', async () => {
      await request(app.getHttpServer())
        .post('/chat/messages')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .send({ room: '  UTBK-2026  ', message: 'Halo pejuang UTBK!' })
        .expect(201);

      await request(app.getHttpServer())
        .post('/chat/messages')
        .set('Authorization', `Bearer ${studentTwoToken}`)
        .send({ message: 'Pesan di GLOBAL' })
        .expect(201);

      const customRoom = await request(app.getHttpServer())
        .get('/chat/messages?room=UTBK-2026')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .expect(200);

      expect(customRoom.body.room).toBe('UTBK-2026');
      expect(customRoom.body.data).toHaveLength(1);
      expect(customRoom.body.data[0].message).toBe('Halo pejuang UTBK!');

      const globalRoom = await request(app.getHttpServer())
        .get('/chat/messages')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .expect(200);

      expect(globalRoom.body.data).toHaveLength(1);
      expect(globalRoom.body.data[0].message).toBe('Pesan di GLOBAL');
    });

    it('POST /chat/messages supports replyToId and broadcasts newMessage over Socket.IO', async () => {
      const listener = await connectClient({
        auth: { token: studentTwoToken },
      });

      const parentRes = await request(app.getHttpServer())
        .post('/chat/messages')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .send({ message: 'Siapa punya catatan TPS?' })
        .expect(201);

      const nextBroadcast = waitForEvent(listener, 'newMessage');
      const replyRes = await request(app.getHttpServer())
        .post('/chat/messages')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .send({
          message: 'Ini link ringkasannya',
          replyToId: parentRes.body.id,
        })
        .expect(201);

      expect(replyRes.body.replyToId).toBe(parentRes.body.id);
      expect(replyRes.body.replyTo).toMatchObject({
        id: parentRes.body.id,
        message: 'Siapa punya catatan TPS?',
      });

      const wsPayload = await nextBroadcast;
      expect(wsPayload.id).toBe(replyRes.body.id);
      expect(wsPayload.message).toBe('Ini link ringkasannya');
    });

    it('DELETE /chat/messages/:id allows sender and ADMIN to soft-delete and broadcasts messageDeleted', async () => {
      const listener = await connectClient({
        auth: { token: studentTwoToken },
      });

      const m1 = await request(app.getHttpServer())
        .post('/chat/messages')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .send({ message: 'Typo pesan' })
        .expect(201);

      const m2 = await request(app.getHttpServer())
        .post('/chat/messages')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .send({ message: 'Pesan dimoderasi admin' })
        .expect(201);

      const delEvent1Promise = waitForEvent(listener, 'messageDeleted');
      const del1 = await request(app.getHttpServer())
        .delete(`/chat/messages/${m1.body.id}`)
        .set('Authorization', `Bearer ${studentOneToken}`)
        .expect(200);
      expect(del1.body).toEqual({
        message: 'Pesan chat berhasil dihapus',
        id: m1.body.id,
        uuid: m1.body.uuid,
        room: 'GLOBAL',
      });
      const delEvent1 = await delEvent1Promise;
      expect(delEvent1).toEqual({
        id: m1.body.id,
        uuid: m1.body.uuid,
        room: 'GLOBAL',
      });

      const delEvent2Promise = waitForEvent(listener, 'messageDeleted');
      await request(app.getHttpServer())
        .delete(`/chat/messages/${m2.body.id}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .expect(200);
      const delEvent2 = await delEvent2Promise;
      expect(delEvent2.id).toBe(m2.body.id);

      const history = await request(app.getHttpServer())
        .get('/chat/messages')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .expect(200);
      expect(history.body.data).toHaveLength(0);
    });

    it('Socket.IO authenticates via auth.token (raw & Bearer) and Authorization header, and auto-joins GLOBAL', async () => {
      const cBearerAuth = await connectClient({
        auth: { token: `Bearer ${studentOneToken}` },
      });
      const cHeaderAuth = trackSocket(
        io(wsUrl, {
          transports: ['websocket'],
          reconnection: false,
          extraHeaders: { authorization: `Bearer ${studentTwoToken}` },
        }),
      );

      await new Promise<void>((resolve, reject) => {
        const timer = setTimeout(() => reject(new Error('Timeout')), 3000);
        cHeaderAuth.once('connect', () => {
          clearTimeout(timer);
          resolve();
        });
      });
      // Give async handleConnection time to auto-join GLOBAL without calling joinRoom explicitly
      await new Promise<void>((resolve) => setTimeout(resolve, 40));

      const msgPromise = waitForEvent(cHeaderAuth, 'newMessage');
      const sendAck = await cBearerAuth.emitWithAck('sendMessage', {
        message: 'Auto-joined GLOBAL test',
      });
      expect(sendAck.status).toBe('ok');
      expect(sendAck.data.room).toBe('GLOBAL');

      const received = await msgPromise;
      expect(received.message).toBe('Auto-joined GLOBAL test');
    });

    it('Socket.IO joinRoom emits joinedRoom and isolates sendMessage broadcasts per room', async () => {
      const globalOnly = await connectClient({
        auth: { token: studentOneToken },
        room: 'GLOBAL',
      });
      const studyRoom = await connectClient({
        auth: { token: studentTwoToken },
        room: 'GLOBAL',
      });

      let globalReceivedCustom = false;
      globalOnly.on('newMessage', (payload: any) => {
        if (payload.room === 'SNBT-Fisika') {
          globalReceivedCustom = true;
        }
      });

      const joinedEventPromise = waitForEvent(studyRoom, 'joinedRoom');
      const joinAck = await studyRoom.emitWithAck('joinRoom', {
        room: 'SNBT-Fisika',
      });
      expect(joinAck).toEqual({ status: 'ok', room: 'SNBT-Fisika' });
      expect(await joinedEventPromise).toEqual({ room: 'SNBT-Fisika' });

      const roomMsgPromise = waitForEvent(studyRoom, 'newMessage');
      const ack = await studyRoom.emitWithAck('sendMessage', {
        room: 'SNBT-Fisika',
        message: 'Ada yang bahas hukum Newton?',
      });
      expect(ack.status).toBe('ok');
      const roomMsg = await roomMsgPromise;
      expect(roomMsg.room).toBe('SNBT-Fisika');

      await new Promise<void>((resolve) => setTimeout(resolve, 50));
      expect(globalReceivedCustom).toBe(false);
    });

    it('Socket.IO typing broadcasts userTyping to other room members while excluding sender', async () => {
      const sender = await connectClient({
        auth: { token: studentOneToken },
        room: 'StudyGroup',
      });
      const receiver = await connectClient({
        auth: { token: studentTwoToken },
        room: 'StudyGroup',
      });

      let senderSawOwnTyping = false;
      sender.on('userTyping', () => {
        senderSawOwnTyping = true;
      });

      const typingPromise = waitForEvent(receiver, 'userTyping');
      const ack = await sender.emitWithAck('typing', {
        room: 'StudyGroup',
        isTyping: true,
      });
      expect(ack).toEqual({ status: 'ok', room: 'StudyGroup', isTyping: true });

      const event = await typingPromise;
      expect(event).toEqual({
        userId: 1,
        uuid: '00000000-0000-0000-0000-000000000001',
        username: 'student_one',
        room: 'StudyGroup',
        isTyping: true,
      });

      await new Promise<void>((resolve) => setTimeout(resolve, 40));
      expect(senderSawOwnTyping).toBe(false);
    });
  });

  describe('Tier 2 — Boundary, Error Handling & Validation', () => {
    it('enforces REST JWT auth (401) across all chat endpoints', async () => {
      await request(app.getHttpServer()).get('/chat/messages').expect(401);
      await request(app.getHttpServer())
        .post('/chat/messages')
        .send({ message: 'Hi' })
        .expect(401);
      await request(app.getHttpServer()).delete('/chat/messages/1').expect(401);
    });

    it('validates GET /chat/messages limit [1..100] (no clamping), beforeId, room length, and forbidNonWhitelisted', async () => {
      for (const query of [
        '/chat/messages?limit=0',
        '/chat/messages?limit=-1',
        '/chat/messages?limit=101',
        '/chat/messages?beforeId=0',
        '/chat/messages?beforeId=abc',
        `/chat/messages?room=${'R'.repeat(192)}`,
        '/chat/messages?extra=1',
      ]) {
        await request(app.getHttpServer())
          .get(query)
          .set('Authorization', `Bearer ${studentOneToken}`)
          .expect(400);
      }
    });

    it('validates POST /chat/messages DTO and missing/deleted replyToId (400 & 404)', async () => {
      await request(app.getHttpServer())
        .post('/chat/messages')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .send({ message: '   ' })
        .expect(400);

      await request(app.getHttpServer())
        .post('/chat/messages')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .send({ message: 'Valid', room: 'X'.repeat(192) })
        .expect(400);

      await request(app.getHttpServer())
        .post('/chat/messages')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .send({ message: 'Valid', replyToId: '1' })
        .expect(400);

      await request(app.getHttpServer())
        .post('/chat/messages')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .send({ message: 'Valid', replyToId: 0 })
        .expect(400);

      await request(app.getHttpServer())
        .post('/chat/messages')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .send({ message: 'Valid', unknownKey: true })
        .expect(400);

      const missingReply = await request(app.getHttpServer())
        .post('/chat/messages')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .send({ message: 'Replying to ghost', replyToId: 99999 })
        .expect(404);
      expect(missingReply.body.message).toBe(
        'Pesan yang dibalas tidak ditemukan',
      );

      // Cross-room replyToId must be rejected with 400 (both REST and WS)
      const vipMsg = await request(app.getHttpServer())
        .post('/chat/messages')
        .set('Authorization', `Bearer ${studentTwoToken}`)
        .send({ room: 'private-vip-room', message: 'Rahasia VIP' })
        .expect(201);

      const crossRoomRest = await request(app.getHttpServer())
        .post('/chat/messages')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .send({
          room: 'GLOBAL',
          message: 'Intip pesan VIP',
          replyToId: vipMsg.body.id,
        })
        .expect(400);
      expect(crossRoomRest.body.message).toBe(
        'Pesan yang dibalas tidak berada di room yang sama',
      );

      const wsClient = await connectClient({
        auth: { token: studentOneToken },
        room: 'GLOBAL',
      });
      const crossRoomWsErr = waitForEvent(wsClient, 'error');
      const crossRoomWsAck = await wsClient.emitWithAck('sendMessage', {
        room: 'GLOBAL',
        message: 'Intip via WS',
        replyToId: vipMsg.body.id,
      });
      expect(crossRoomWsAck).toEqual({
        status: 'error',
        message: 'Pesan yang dibalas tidak berada di room yang sama',
      });
      expect(await crossRoomWsErr).toEqual({
        message: 'Pesan yang dibalas tidak berada di room yang sama',
      });
    });

    it('returns hasMore=false when returned message count equals limit exactly', async () => {
      for (let i = 1; i <= 3; i++) {
        await request(app.getHttpServer())
          .post('/chat/messages')
          .set('Authorization', `Bearer ${studentOneToken}`)
          .send({ room: 'EXACT-LIMIT', message: `Exact ${i}` })
          .expect(201);
      }

      const res = await request(app.getHttpServer())
        .get('/chat/messages?room=EXACT-LIMIT&limit=3')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .expect(200);

      expect(res.body.data).toHaveLength(3);
      expect(res.body.hasMore).toBe(false);
    });

    it('isolates messageDeleted broadcasts per room', async () => {
      const globalListener = await connectClient({
        auth: { token: studentOneToken },
        room: 'GLOBAL',
      });
      const otherRoomListener = await connectClient({
        auth: { token: studentTwoToken },
        room: 'ROOM-B',
      });

      let globalSawDeleted = false;
      globalListener.on('messageDeleted', () => {
        globalSawDeleted = true;
      });

      const msgInB = await request(app.getHttpServer())
        .post('/chat/messages')
        .set('Authorization', `Bearer ${studentTwoToken}`)
        .send({ room: 'ROOM-B', message: 'Hanya di ROOM-B' })
        .expect(201);

      const roomBDeletedPromise = waitForEvent(otherRoomListener, 'messageDeleted');
      await request(app.getHttpServer())
        .delete(`/chat/messages/${msgInB.body.id}`)
        .set('Authorization', `Bearer ${studentTwoToken}`)
        .expect(200);

      const deletedPayload = await roomBDeletedPromise;
      expect(deletedPayload.id).toBe(msgInB.body.id);
      expect(deletedPayload.room).toBe('ROOM-B');

      await new Promise<void>((resolve) => setTimeout(resolve, 40));
      expect(globalSawDeleted).toBe(false);
    });

    it('preserves replyToId while setting replyTo to null when parent message is soft-deleted', async () => {
      const parent = await request(app.getHttpServer())
        .post('/chat/messages')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .send({ message: 'Pesan induk' })
        .expect(201);

      const child = await request(app.getHttpServer())
        .post('/chat/messages')
        .set('Authorization', `Bearer ${studentTwoToken}`)
        .send({ message: 'Balasan anak', replyToId: parent.body.id })
        .expect(201);

      await request(app.getHttpServer())
        .delete(`/chat/messages/${parent.body.id}`)
        .set('Authorization', `Bearer ${studentOneToken}`)
        .expect(200);

      const history = await request(app.getHttpServer())
        .get('/chat/messages')
        .set('Authorization', `Bearer ${studentTwoToken}`)
        .expect(200);

      expect(history.body.data).toHaveLength(1);
      expect(history.body.data[0].id).toBe(child.body.id);
      expect(history.body.data[0].replyToId).toBe(parent.body.id);
      expect(history.body.data[0].replyTo).toBeNull();
    });

    it('enforces DELETE /chat/messages/:id authorization (403), missing/0/-1 (404), and ParseIntPipe (400)', async () => {
      const m = await request(app.getHttpServer())
        .post('/chat/messages')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .send({ message: 'Milik Student 1' })
        .expect(201);

      const forbidden = await request(app.getHttpServer())
        .delete(`/chat/messages/${m.body.id}`)
        .set('Authorization', `Bearer ${studentTwoToken}`)
        .expect(403);
      expect(forbidden.body.message).toBe(
        'Anda tidak memiliki akses untuk menghapus pesan ini',
      );

      for (const id of [99999, 0, -1]) {
        const res = await request(app.getHttpServer())
          .delete(`/chat/messages/${id}`)
          .set('Authorization', `Bearer ${studentOneToken}`)
          .expect(404);
        expect(res.body.message).toBe('Pesan chat tidak ditemukan');
      }

      await request(app.getHttpServer())
        .delete('/chat/messages/abc')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .expect(400);
    });

    it('Socket.IO rejects missing, whitespace, expired, tampered, missing-claim, and invalid-role JWTs pre-connect via connect_error (no connect event)', async () => {
      const jwtSecret = process.env.JWT_SECRET ?? TEST_JWT_SECRET;
      const jwtHelper = new JwtService({ secret: jwtSecret });

      const expiredJwt = jwtHelper.sign(
        {
          id: 1,
          uuid: '00000000-0000-0000-0000-000000000001',
          username: 'student_one',
          role: Role.USER,
        },
        { expiresIn: -10 },
      );
      const validParts = studentOneToken.split('.');
      const tamperedJwt = `${validParts[0]}.${validParts[1]}.tampered_sig_xyz`;
      const missingClaimJwt = jwtHelper.sign({ id: 1 });
      const invalidRoleJwt = jwtHelper.sign({
        id: 1,
        uuid: '00000000-0000-0000-0000-000000000001',
        username: 'student_one',
        role: 'SUPERADMIN',
      });

      const cases = [
        { auth: undefined, expected: 'Token autentikasi tidak ditemukan' },
        { auth: { token: 'Bearer   ' }, expected: 'Token autentikasi tidak ditemukan' },
        {
          auth: { token: 'invalid.jwt.token' },
          expected: 'Token tidak valid atau telah kedaluwarsa',
        },
        {
          auth: { token: expiredJwt },
          expected: 'Token tidak valid atau telah kedaluwarsa',
        },
        {
          auth: { token: tamperedJwt },
          expected: 'Token tidak valid atau telah kedaluwarsa',
        },
        {
          auth: { token: missingClaimJwt },
          expected: 'Token tidak valid atau telah kedaluwarsa',
        },
        {
          auth: { token: invalidRoleJwt },
          expected: 'Token tidak valid atau telah kedaluwarsa',
        },
      ];

      for (const testCase of cases) {
        const socket = trackSocket(
          io(wsUrl, {
            transports: ['websocket'],
            reconnection: false,
            auth: testCase.auth,
          }),
        );

        let connectFired = false;
        socket.on('connect', () => {
          connectFired = true;
        });

        const err = await new Promise<Error>((resolve, reject) => {
          const timer = setTimeout(() => {
            reject(new Error('Timed out waiting for WS connect_error'));
          }, 3000);

          socket.once('connect_error', (connectErr) => {
            clearTimeout(timer);
            resolve(connectErr);
          });
        });

        expect(err.message).toBe(testCase.expected);
        expect(connectFired).toBe(false);
        expect(socket.connected).toBe(false);
      }
    });

    it('Socket.IO falls back to headers.authorization when auth.token is "Bearer " and supports immediate joinRoom in connect handler', async () => {
      const socket = trackSocket(
        io(wsUrl, {
          transports: ['websocket'],
          reconnection: false,
          auth: { token: 'Bearer   ' },
          extraHeaders: { authorization: `Bearer ${studentOneToken}` },
        }),
      );

      const immediateJoinAck = await new Promise<any>((resolve, reject) => {
        const timer = setTimeout(() => {
          reject(new Error('Timed out waiting for immediate joinRoom on connect'));
        }, 3000);

        socket.once('connect', () => {
          socket.emit('joinRoom', { room: 'IMMEDIATE-JOIN' }, (ack: any) => {
            clearTimeout(timer);
            resolve(ack);
          });
        });
        socket.once('connect_error', (err) => {
          clearTimeout(timer);
          reject(err);
        });
      });

      expect(immediateJoinAck).toEqual({
        status: 'ok',
        room: 'IMMEDIATE-JOIN',
      });
    });

    it('Socket.IO emits error and does not broadcast for invalid joinRoom, sendMessage, and typing payloads', async () => {
      const sender = await connectClient({
        auth: { token: studentOneToken },
      });
      const observer = await connectClient({
        auth: { token: studentTwoToken },
      });

      let broadcastSeen = false;
      observer.on('newMessage', () => {
        broadcastSeen = true;
      });
      observer.on('userTyping', () => {
        broadcastSeen = true;
      });

      const badJoinErr = waitForEvent(sender, 'error');
      const badJoinAck = await sender.emitWithAck('joinRoom', {
        room: 'A'.repeat(192),
      });
      expect(badJoinAck).toEqual({
        status: 'error',
        message: 'Nama room maksimal 191 karakter',
      });
      expect(await badJoinErr).toEqual({
        message: 'Nama room maksimal 191 karakter',
      });

      const badSendErr = waitForEvent(sender, 'error');
      const badSendAck = await sender.emitWithAck('sendMessage', {
        message: '   ',
      });
      expect(badSendAck).toEqual({
        status: 'error',
        message: 'Pesan chat tidak boleh kosong',
      });
      expect(await badSendErr).toEqual({
        message: 'Pesan chat tidak boleh kosong',
      });

      const badTypingErr = waitForEvent(sender, 'error');
      const badTypingAck = await sender.emitWithAck('typing', {
        isTyping: 'yes',
      });
      expect(badTypingAck).toEqual({
        status: 'error',
        message: 'isTyping harus berupa boolean',
      });
      expect(await badTypingErr).toEqual({
        message: 'isTyping harus berupa boolean',
      });

      await new Promise<void>((resolve) => setTimeout(resolve, 40));
      expect(broadcastSeen).toBe(false);
    });
  });

  describe('Tier 4 — Real-World Study Room Collaboration & Admin Moderation Scenario', () => {
    it('supports hybrid REST + Socket.IO study room chat, typing indicators, threaded replies, history fetch, and ADMIN deletion', async () => {
      const room = 'SNBT-TPS-2026';
      const student1Socket = await connectClient({
        auth: { token: studentOneToken },
        room,
      });
      const student2Socket = await connectClient({
        auth: { token: studentTwoToken },
        room,
      });

      // Student 1 sends initial question via REST
      const qPromise = waitForEvent(student2Socket, 'newMessage');
      const qRes = await request(app.getHttpServer())
        .post('/chat/messages')
        .set('Authorization', `Bearer ${studentOneToken}`)
        .send({ room, message: 'Ada yang mau bahas silogisme?' })
        .expect(201);
      const qEvent = await qPromise;
      expect(qEvent.id).toBe(qRes.body.id);

      // Student 2 indicates typing, then replies over Socket.IO referencing replyToId
      const typingPromise = waitForEvent(student1Socket, 'userTyping');
      await student2Socket.emitWithAck('typing', { room, isTyping: true });
      const typingEvt = await typingPromise;
      expect(typingEvt.username).toBe('student_two');

      const replyPromise = waitForEvent(student1Socket, 'newMessage');
      const replyAck = await student2Socket.emitWithAck('sendMessage', {
        room,
        message: 'Ayo bahas nomor 3!',
        replyToId: qRes.body.id,
      });
      expect(replyAck.status).toBe('ok');
      const replyEvt = await replyPromise;
      expect(replyEvt.replyToId).toBe(qRes.body.id);

      // Admin deletes the initial message via REST, triggering messageDeleted
      const deletedPromise = waitForEvent(student1Socket, 'messageDeleted');
      await request(app.getHttpServer())
        .delete(`/chat/messages/${qRes.body.id}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .expect(200);
      const deletedEvt = await deletedPromise;
      expect(deletedEvt).toEqual({
        id: qRes.body.id,
        uuid: qRes.body.uuid,
        room,
      });

      // REST history reflects remaining reply with replyTo: null
      const historyRes = await request(app.getHttpServer())
        .get(`/chat/messages?room=${room}`)
        .set('Authorization', `Bearer ${studentOneToken}`)
        .expect(200);
      expect(historyRes.body.data).toHaveLength(1);
      expect(historyRes.body.data[0].replyToId).toBe(qRes.body.id);
      expect(historyRes.body.data[0].replyTo).toBeNull();
    });
  });
});
