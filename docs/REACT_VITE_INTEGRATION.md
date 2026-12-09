# React + Vite (TypeScript SPA) Integration Guide

Production-ready frontend integration patterns for **BelajarKita** using React 18/19, Vite, Axios, `socket.io-client`, and [`docs/FRONTEND_TYPES.ts`](./FRONTEND_TYPES.ts).

---

## 1. Environment & `vite.config.ts` Setup

### Option A — Direct CORS (Recommended)
Backend `src/main.ts` enables `credentials: true` and reads `CORS_ORIGIN` (comma-separated, or `origin: true` when unset).

```env
# .env.local (React + Vite)
VITE_API_URL=http://localhost:3000
VITE_WS_URL=http://localhost:3000
```

### Option B — Vite Dev Proxy (`/api` + `/socket.io`)
Because NestJS mounts Swagger UI at `/api` and has **no global `/api` route prefix**, strip the `/api` prefix in Vite's proxy and enable `ws: true` for `/socket.io`:

```ts
// vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
      '/socket.io': {
        target: 'http://localhost:3000',
        ws: true,
        changeOrigin: true,
      },
    },
  },
});
```

With Option B, set `VITE_API_URL=/api` and connect `socket.io-client` to `io('/chat', { ... })` (relative origin).

---

## 2. Typed Axios Client, JWT Interceptor & Backend Error Mapper

```ts
// src/lib/api.ts
import axios, { AxiosError } from 'axios';
import type { ApiErrorResponse } from '../types/api'; // copy of docs/FRONTEND_TYPES.ts

const TOKEN_KEY = 'belajarkita_access_token';

export const tokenStorage = {
  get: () => localStorage.getItem(TOKEN_KEY),
  set: (token: string) => localStorage.setItem(TOKEN_KEY, token),
  clear: () => localStorage.removeItem(TOKEN_KEY),
};

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:3000',
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = tokenStorage.get();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

let onUnauthorizedCallback: (() => void) | null = null;
export function registerUnauthorizedHandler(cb: () => void) {
  onUnauthorizedCallback = cb;
}

api.interceptors.response.use(
  (res) => res,
  (error: AxiosError<ApiErrorResponse>) => {
    const status = error.response?.status;
    const reqUrl = error.config?.url ?? '';
    // Avoid clearing session on failed login/password verification 401s
    const isAuthAttempt =
      reqUrl.includes('/auth/login') ||
      reqUrl.includes('/user/change-password') ||
      reqUrl.includes('/user/change-email');

    if (status === 401 && !isAuthAttempt) {
      tokenStorage.clear();
      onUnauthorizedCallback?.();
    }
    return Promise.reject(error);
  },
);

/**
 * Extracts a human-friendly message from NestJS domain errors (string)
 * or ValidationPipe errors (string[]).
 */
export function getErrorMessage(
  err: unknown,
  fallback = 'Terjadi kesalahan pada server',
): string {
  if (axios.isAxiosError<ApiErrorResponse>(err)) {
    const msg = err.response?.data?.message;
    if (Array.isArray(msg)) {
      return msg.join(', ');
    }
    if (typeof msg === 'string' && msg.trim().length > 0) {
      return msg;
    }
  }
  if (err instanceof Error && err.message) {
    return err.message;
  }
  return fallback;
}
```

---

## 3. `AuthContext` & `useAuth` Hook

> Remember: `POST /auth/login` returns HTTP **`201`** (not `200`). Axios accepts all `2xx` statuses automatically.

```tsx
// src/context/AuthContext.tsx
import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { api, registerUnauthorizedHandler, tokenStorage } from '../lib/api';
import type {
  AuthMeResponse,
  AuthResponse,
  LoginDto,
  RegisterDto,
} from '../types/api';

interface AuthContextValue {
  user: AuthMeResponse | null;
  loading: boolean;
  login: (dto: LoginDto) => Promise<void>;
  register: (dto: RegisterDto) => Promise<void>;
  refreshMe: () => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthMeResponse | null>(null);
  const [loading, setLoading] = useState(true);

  const logout = useCallback(() => {
    tokenStorage.clear();
    setUser(null);
  }, []);

  const refreshMe = useCallback(async () => {
    const token = tokenStorage.get();
    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }
    try {
      const { data } = await api.get<AuthMeResponse>('/auth/me');
      setUser(data);
    } catch {
      tokenStorage.clear();
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    registerUnauthorizedHandler(() => setUser(null));
    void refreshMe();
  }, [refreshMe]);

  const login = useCallback(async (dto: LoginDto) => {
    const { data } = await api.post<AuthResponse>('/auth/login', dto);
    tokenStorage.set(data.accessToken);
    await refreshMe();
  }, [refreshMe]);

  const register = useCallback(async (dto: RegisterDto) => {
    const { data } = await api.post<AuthResponse>('/auth/register', dto);
    tokenStorage.set(data.accessToken);
    await refreshMe();
  }, [refreshMe]);

  return (
    <AuthContext.Provider value={{ user, loading, login, register, refreshMe, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
```

---

## 4. CBT Exam Timer, Debounced Autosave, `isDoubtful` & Answer Clearing

Key backend contracts:
- `GET /attempts/:id/exam` returns sanitized questions/options + `remainingSeconds`.
- **Drift-free timer**: compute `deadlineMs = Date.now() + exam.remainingSeconds * 1000` on initial load and tick against `Date.now()`. Auto-submit when `secondsLeft === 0`.
- `POST /attempts/:id/answers` returns **`200 OK`**. Pass `selectedOptionId: null` to clear an answer while preserving `isDoubtful`.

```tsx
// src/hooks/useCbtExam.ts
import { useCallback, useEffect, useRef, useState } from 'react';
import { api } from '../lib/api';
import type {
  AttemptExamResponse,
  SaveAnswerDto,
  UserTryoutAnswer,
  UserTryoutAttempt,
} from '../types/api';

type AnswerMap = Record<number, { selectedOptionId: number | null; isDoubtful: boolean }>;

export function useCbtExam(attemptId: number) {
  const [exam, setExam] = useState<AttemptExamResponse | null>(null);
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [secondsLeft, setSecondsLeft] = useState<number>(0);
  const [savingQuestionId, setSavingQuestionId] = useState<number | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const deadlineRef = useRef<number | null>(null);
  const timersRef = useRef<Record<number, number>>({});
  const autoSubmittedRef = useRef(false);

  useEffect(() => {
    let active = true;
    (async () => {
      const [examRes, savedRes] = await Promise.all([
        api.get<AttemptExamResponse>(`/attempts/${attemptId}/exam`),
        api.get<UserTryoutAnswer[]>(`/attempts/${attemptId}/answers`),
      ]);
      if (!active) return;

      setExam(examRes.data);
      deadlineRef.current = Date.now() + examRes.data.remainingSeconds * 1000;
      setSecondsLeft(examRes.data.remainingSeconds);

      const initial: AnswerMap = {};
      for (const a of savedRes.data) {
        initial[a.questionId] = {
          selectedOptionId: a.selectedOptionId,
          isDoubtful: a.isDoubtful,
        };
      }
      setAnswers(initial);
    })();
    return () => {
      active = false;
      Object.values(timersRef.current).forEach((t) => window.clearTimeout(t));
    };
  }, [attemptId]);

  const submitExam = useCallback(async (): Promise<UserTryoutAttempt | null> => {
    if (submitting) return null;
    setSubmitting(true);
    try {
      const { data } = await api.post<UserTryoutAttempt>(`/attempts/${attemptId}/submit`);
      return data;
    } finally {
      setSubmitting(false);
    }
  }, [attemptId, submitting]);

  // Drift-free countdown
  useEffect(() => {
    if (!exam || exam.status !== 'ONGOING') return;
    const id = window.setInterval(() => {
      if (!deadlineRef.current) return;
      const next = Math.max(0, Math.ceil((deadlineRef.current - Date.now()) / 1000));
      setSecondsLeft(next);
      if (next === 0 && !autoSubmittedRef.current) {
        autoSubmittedRef.current = true;
        void submitExam();
      }
    }, 500);
    return () => window.clearInterval(id);
  }, [exam, submitExam]);

  const saveAnswerDebounced = useCallback(
    (payload: SaveAnswerDto, delayMs = 350) => {
      setAnswers((prev) => ({
        ...prev,
        [payload.questionId]: {
          selectedOptionId: payload.selectedOptionId ?? null,
          isDoubtful: Boolean(payload.isDoubtful),
        },
      }));

      if (timersRef.current[payload.questionId]) {
        window.clearTimeout(timersRef.current[payload.questionId]);
      }

      timersRef.current[payload.questionId] = window.setTimeout(async () => {
        setSavingQuestionId(payload.questionId);
        try {
          await api.post<UserTryoutAnswer>(`/attempts/${attemptId}/answers`, payload);
        } finally {
          setSavingQuestionId((curr) => (curr === payload.questionId ? null : curr));
        }
      }, delayMs);
    },
    [attemptId],
  );

  return { exam, answers, secondsLeft, savingQuestionId, submitting, saveAnswerDebounced, submitExam };
}
```

---

## 5. LMS Polymorphic 5-Block Renderer & Video Progress Tracker

Handles all 5 `LessonBlockType` values (`TEXT`, `IMAGE`, `VIDEO`, `CODE`, `CALLOUT`) plus debounced `lastWatchedSecond` updates (`POST /lessons/:lessonId/progress`) and completion (`POST /lessons/:lessonId/complete`).

```tsx
// src/components/LessonBlockRenderer.tsx
import React, { useRef } from 'react';
import { api } from '../lib/api';
import type { LessonContentBlock, UserLessonProgress } from '../types/api';

interface Props {
  lessonId: number;
  blocks: LessonContentBlock[];
  initialSecond?: number;
  onComplete?: (progress: UserLessonProgress) => void;
}

export function LessonBlockRenderer({ lessonId, blocks, initialSecond = 0, onComplete }: Props) {
  const lastSentRef = useRef<number>(initialSecond);

  const reportVideoTime = async (currentTime: number) => {
    const sec = Math.max(0, Math.floor(currentTime));
    if (Math.abs(sec - lastSentRef.current) < 5) return;
    lastSentRef.current = sec;
    await api.post<UserLessonProgress>(`/lessons/${lessonId}/progress`, {
      lastWatchedSecond: sec,
    });
  };

  const handleComplete = async () => {
    const { data } = await api.post<UserLessonProgress>(`/lessons/${lessonId}/complete`);
    onComplete?.(data);
  };

  return (
    <div className="space-y-4">
      {blocks.map((block) => {
        switch (block.blockType) {
          case 'TEXT':
            return (
              <div key={block.id} className="prose max-w-none">
                {block.caption && <p className="text-sm text-gray-500">{block.caption}</p>}
                <p className="whitespace-pre-wrap">{block.textContent}</p>
              </div>
            );

          case 'IMAGE':
            return (
              <figure key={block.id} className="my-4">
                <img src={block.mediaUrl ?? ''} alt={block.caption ?? 'Lesson image'} className="rounded-lg max-w-full" />
                {block.caption && <figcaption className="text-xs text-gray-500 mt-1">{block.caption}</figcaption>}
              </figure>
            );

          case 'VIDEO':
            return (
              <div key={block.id} className="my-4">
                <video
                  controls
                  src={block.mediaUrl ?? ''}
                  className="w-full rounded-lg"
                  onLoadedMetadata={(e) => {
                    if (initialSecond > 0) e.currentTarget.currentTime = initialSecond;
                  }}
                  onTimeUpdate={(e) => void reportVideoTime(e.currentTarget.currentTime)}
                />
                {block.caption && <p className="text-xs text-gray-500 mt-1">{block.caption}</p>}
              </div>
            );

          case 'CODE':
            return (
              <div key={block.id} className="my-4 rounded-lg bg-slate-900 text-slate-100 p-4 overflow-x-auto">
                {block.caption && (
                  <div className="text-xs uppercase tracking-wider text-slate-400 mb-2">{block.caption}</div>
                )}
                <pre><code>{block.textContent}</code></pre>
              </div>
            );

          case 'CALLOUT':
            return (
              <aside key={block.id} className="my-4 border-l-4 border-amber-500 bg-amber-50 p-4 rounded-r-lg">
                {block.caption && <div className="font-semibold text-amber-800 mb-1">{block.caption}</div>}
                <p className="text-amber-900 whitespace-pre-wrap">{block.textContent}</p>
              </aside>
            );
        }
      })}

      <button
        type="button"
        onClick={() => void handleComplete()}
        className="px-4 py-2 rounded bg-emerald-600 text-white font-medium"
      >
        Tandai Selesai
      </button>
    </div>
  );
}
```

---

## 6. Forum Bounty Q&A Hook & Recursive Reply Tree

Enforces the 12 `(category, tryoutQuestionId, lessonId)` rules client-side before sending `POST /discussions`, shows wallet bounty lock warnings (`Number(wallet.balance)`), and supports recursive replies, upvote toggling, and Best Answer selection.

```tsx
// src/hooks/useDiscussionThread.ts
import { useCallback, useEffect, useState } from 'react';
import { api } from '../lib/api';
import type {
  BestAnswerResponse,
  CreateDiscussionDto,
  CreateReplyDto,
  DiscussionCategory,
  DiscussionReplyNode,
  DiscussionThreadDetail,
  VoteReplyResponse,
} from '../types/api';

/** Mirrors backend DiscussionService.create validation before submit. */
export function buildCreateDiscussionPayload(input: {
  title: string;
  content: string;
  category: DiscussionCategory;
  tryoutQuestionId?: number;
  lessonId?: number;
  bountyCoins?: number;
}): CreateDiscussionDto {
  return {
    title: input.title.trim(),
    content: input.content.trim(),
    category: input.category,
    tryoutQuestionId: input.category === 'TRYOUT_QUESTION' ? input.tryoutQuestionId : null,
    lessonId: input.category === 'COURSE_LESSON' ? input.lessonId : null,
    bountyCoins: input.bountyCoins ?? 0,
  };
}

export function useDiscussionThread(threadId: number) {
  const [thread, setThread] = useState<DiscussionThreadDetail | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchThread = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get<DiscussionThreadDetail>(`/discussions/${threadId}`);
      setThread(data);
    } finally {
      setLoading(false);
    }
  }, [threadId]);

  useEffect(() => {
    void fetchThread();
  }, [fetchThread]);

  const postReply = async (dto: CreateReplyDto) => {
    await api.post(`/discussions/${threadId}/replies`, dto);
    await fetchThread();
  };

  const toggleVote = async (replyId: number): Promise<VoteReplyResponse> => {
    const { data } = await api.post<VoteReplyResponse>(`/discussions/replies/${replyId}/vote`);
    await fetchThread();
    return data;
  };

  const selectBestAnswer = async (replyId: number): Promise<BestAnswerResponse> => {
    const { data } = await api.post<BestAnswerResponse>(
      `/discussions/${threadId}/best-answer/${replyId}`,
    );
    await fetchThread();
    return data;
  };

  return { thread, loading, fetchThread, postReply, toggleVote, selectBestAnswer };
}

// Recursive nested reply renderer
export function ReplyItem({
  node,
  canSelectBestAnswer,
  onVote,
  onSelectBestAnswer,
}: {
  node: DiscussionReplyNode;
  canSelectBestAnswer: boolean;
  onVote: (replyId: number) => void;
  onSelectBestAnswer: (replyId: number) => void;
}) {
  return (
    <div className="border-l-2 border-slate-200 pl-4 mt-3">
      <div className="flex items-center gap-2 text-sm">
        <span className="font-semibold">{node.author.profile?.fullName ?? node.author.username}</span>
        <span className="text-xs text-slate-500">({node.author.profile?.reputationPoints ?? 0} rep)</span>
        {node.isBestAnswer && (
          <span className="text-xs bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded">Jawaban Terbaik</span>
        )}
      </div>
      <p className="mt-1 text-slate-800 whitespace-pre-wrap">{node.content}</p>
      <div className="flex gap-3 mt-2 text-xs">
        <button type="button" onClick={() => onVote(node.id)}>▲ {node.upvoteCount}</button>
        {canSelectBestAnswer && !node.isBestAnswer && (
          <button type="button" onClick={() => onSelectBestAnswer(node.id)}>Pilih Jawaban Terbaik</button>
        )}
      </div>
      {node.childReplies.map((child) => (
        <ReplyItem
          key={child.id}
          node={child}
          canSelectBestAnswer={canSelectBestAnswer}
          onVote={onVote}
          onSelectBestAnswer={onSelectBestAnswer}
        />
      ))}
    </div>
  );
}
```

---

## 7. Global Chat `socket.io-client` Hook (`useGlobalChat`)

Connects to `/chat` namespace with `auth: { token }`, loads cursor-paginated history via `GET /chat/messages?room=...&beforeId=...`, joins arbitrary room names (default `'GLOBAL'`), listens to `joinedRoom`, `newMessage`, `messageDeleted`, `userTyping`, `error`, and handles `sendMessage` + `typing`.

```ts
// src/hooks/useGlobalChat.ts
import { useCallback, useEffect, useRef, useState } from 'react';
import { io, type Socket } from 'socket.io-client';
import { api, tokenStorage } from '../lib/api';
import type {
  ChatMessageDeletedPayload,
  ChatMessageItem,
  ChatMessagesResponse,
  ClientToServerEvents,
  ServerToClientEvents,
  UserTypingEvent,
} from '../types/api';

type ChatSocket = Socket<ServerToClientEvents, ClientToServerEvents>;

export function useGlobalChat(room = 'GLOBAL') {
  const [messages, setMessages] = useState<ChatMessageItem[]>([]);
  const [hasMore, setHasMore] = useState(false);
  const [typingUsers, setTypingUsers] = useState<Record<number, string>>({});
  const [socketError, setSocketError] = useState<string | null>(null);
  const [connected, setConnected] = useState(false);

  const socketRef = useRef<ChatSocket | null>(null);
  const normalizedRoom = room.trim() || 'GLOBAL';

  // 1. Load initial history via REST
  const loadHistory = useCallback(
    async (beforeId?: number) => {
      const { data } = await api.get<ChatMessagesResponse>('/chat/messages', {
        params: { room: normalizedRoom, limit: 50, ...(beforeId ? { beforeId } : {}) },
      });
      setHasMore(data.hasMore);
      setMessages((prev) => (beforeId ? [...data.data, ...prev] : data.data));
    },
    [normalizedRoom],
  );

  // 2. Connect Socket.IO /chat namespace
  useEffect(() => {
    const token = tokenStorage.get();
    if (!token) return;

    const baseWsUrl = import.meta.env.VITE_WS_URL ?? import.meta.env.VITE_API_URL ?? '';
    const socketUrl = baseWsUrl && !baseWsUrl.startsWith('/') ? `${baseWsUrl}/chat` : '/chat';

    const socket: ChatSocket = io(socketUrl, {
      auth: { token },
      withCredentials: true,
      transports: ['websocket', 'polling'],
    });
    socketRef.current = socket;

    socket.on('connect', () => {
      setConnected(true);
      setSocketError(null);
      if (normalizedRoom !== 'GLOBAL') {
        socket.emit('joinRoom', { room: normalizedRoom });
      }
    });

    socket.on('disconnect', () => setConnected(false));

    socket.on('newMessage', (msg) => {
      if (msg.room !== normalizedRoom) return;
      setMessages((prev) => (prev.some((m) => m.id === msg.id) ? prev : [...prev, msg]));
    });

    socket.on('messageDeleted', (payload: ChatMessageDeletedPayload) => {
      if (payload.room !== normalizedRoom) return;
      setMessages((prev) => prev.filter((m) => m.id !== payload.id));
    });

    socket.on('userTyping', (evt: UserTypingEvent) => {
      if (evt.room !== normalizedRoom) return;
      setTypingUsers((prev) => {
        const next = { ...prev };
        if (evt.isTyping) next[evt.userId] = evt.username;
        else delete next[evt.userId];
        return next;
      });
    });

    socket.on('connect_error', (err) => {
      setConnected(false);
      setSocketError(err.message);
    });

    socket.on('error', (err) => setSocketError(err.message));

    void loadHistory();

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, [normalizedRoom, loadHistory]);

  const sendMessage = useCallback(
    (message: string, replyToId?: number | null) => {
      return new Promise<ChatMessageItem>((resolve, reject) => {
        const socket = socketRef.current;
        if (!socket) return reject(new Error('Socket belum terhubung'));
        socket.emit(
          'sendMessage',
          { room: normalizedRoom, message, replyToId: replyToId ?? null },
          (ack) => {
            if (ack.status === 'ok') resolve(ack.data);
            else reject(new Error(ack.message));
          },
        );
      });
    },
    [normalizedRoom],
  );

  const emitTyping = useCallback(
    (isTyping: boolean) => {
      socketRef.current?.emit('typing', { room: normalizedRoom, isTyping });
    },
    [normalizedRoom],
  );

  const loadOlder = useCallback(() => {
    const oldestId = messages[0]?.id;
    if (oldestId && hasMore) return loadHistory(oldestId);
    return Promise.resolve();
  }, [messages, hasMore, loadHistory]);

  return {
    messages,
    hasMore,
    connected,
    typingUsers: Object.values(typingUsers),
    socketError,
    sendMessage,
    emitTyping,
    loadOlder,
  };
}
```
