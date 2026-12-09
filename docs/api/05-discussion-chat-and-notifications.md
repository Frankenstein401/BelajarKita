# 05 — Discussion Q&A (Bounty & Best Answer), Global Chat (REST + Socket.IO) & Notifications

Covers **14 HTTP operations** across `DiscussionModule` (`@Controller('discussions')`, 7 routes), `ChatModule` (`@Controller('chat')`, 3 REST routes + Socket.IO `/chat` namespace), and `NotificationModule` (`@Controller('notifications')`, 4 routes).

---

## 1. Discussion Q&A (`@ApiTags('Discussion Q&A')`)

### Route Table

| Method | Path | Status | Guard | Purpose |
|---|---|---|---|---|
| `GET` | `/discussions` | `200` | Public | Filterable paginated thread list |
| `POST` | `/discussions/replies/:replyId/vote` | **`200`** (`@HttpCode(200)`) | `JwtAuthGuard` | Toggle upvote (`+/-1` author reputation) |
| `GET` | `/discussions/:id` | `200` | Public | Thread detail (`viewCount + 1`) + nested `childReplies` |
| `POST` | `/discussions` | `201` | `JwtAuthGuard` | Create thread (+ atomic `bountyCoins` lock) |
| `POST` | `/discussions/:id/replies` | `201` | `JwtAuthGuard` | Create reply / nested reply + `DISCUSSION` notification |
| `POST` | `/discussions/:id/best-answer/:replyId` | **`200`** (`@HttpCode(200)`) | `JwtAuthGuard` | Atomic CAS Best Answer + bounty transfer + `+15` rep |
| `DELETE` | `/discussions/:id` | `200` | `JwtAuthGuard` | Soft delete by author/ADMIN + unlock unresolved bounty |

---

### 1.1 `GET /discussions`

- **Query Params (`QueryDiscussionDto`)**:
  - `category?`: `'GENERAL' | 'TRYOUT_QUESTION' | 'COURSE_LESSON'`
  - `tryoutQuestionId?`: integer `1..2147483647`
  - `lessonId?`: integer `1..2147483647`
  - `search?`: string (matches `title` or `content` via escaped `LIKE` `contains` — `%`, `_`, and `\` match literally)
  - `isResolved?`: boolean (`'true'`/`'false'` transformed)
  - `page? = 1` (min `1`, max `1000000`)
  - `limit? = 20` (min `1`, max `2147483647`, **silently clamped to `100`** in `DiscussionService`)
- **Response Example (`200 OK`)**:
```json
{
  "data": [
    {
      "id": 1,
      "uuid": "disc-uuid-1",
      "authorId": 2,
      "title": "Kenapa jawaban B salah pada soal silogisme nomor 3?",
      "content": "Saya bingung di bagian premis minornya.",
      "category": "TRYOUT_QUESTION",
      "tryoutQuestionId": 10,
      "lessonId": null,
      "bountyCoins": 50,
      "isResolved": false,
      "bestReplyId": null,
      "viewCount": 14,
      "createdAt": "2026-11-21T04:00:00.000Z",
      "updatedAt": "2026-11-21T04:00:00.000Z",
      "author": {
        "id": 2,
        "uuid": "u2-uuid",
        "username": "siti",
        "profile": {
          "fullName": "Siti Aminah",
          "avatarUrl": "https://api.dicebear.com/9.x/bottts/svg?seed=siti&backgroundColor=b6e3f4,c0aede,d1d4f9",
          "reputationPoints": 12
        }
      },
      "_count": { "replies": 2 }
    }
  ],
  "total": 1,
  "page": 1,
  "limit": 20,
  "totalPages": 1
}
```

---

### 1.2 `GET /discussions/:id`

- **Behavior**: Atomically increments `viewCount` by `1` before returning the thread, so the returned `viewCount` reflects the incremented value.
- Assembles non-deleted replies (ordered ascending by `createdAt`, `id`) into a recursive `childReplies` tree.
- If linked `tryoutQuestion` or `lesson` has been soft-deleted (`deletedAt !== null`), it is projected as `null`.
- **Response Example (`200 OK`)**:
```json
{
  "id": 1,
  "uuid": "disc-uuid-1",
  "authorId": 2,
  "title": "Kenapa jawaban B salah pada soal silogisme nomor 3?",
  "content": "Saya bingung di bagian premis minornya.",
  "category": "TRYOUT_QUESTION",
  "tryoutQuestionId": 10,
  "lessonId": null,
  "bountyCoins": 50,
  "isResolved": false,
  "bestReplyId": null,
  "viewCount": 15,
  "createdAt": "2026-11-21T04:00:00.000Z",
  "updatedAt": "2026-11-21T04:01:00.000Z",
  "author": {
    "id": 2,
    "uuid": "u2-uuid",
    "username": "siti",
    "profile": { "fullName": "Siti Aminah", "avatarUrl": "...", "reputationPoints": 12 }
  },
  "tryoutQuestion": {
    "id": 10,
    "uuid": "q10-uuid",
    "subtestId": 3,
    "questionText": "Jika semua siswa belajar...",
    "imageUrl": null,
    "questionType": "MULTIPLE_CHOICE"
  },
  "lesson": null,
  "replies": [
    {
      "id": 5,
      "uuid": "rep-uuid-5",
      "threadId": 1,
      "authorId": 3,
      "parentReplyId": null,
      "content": "Karena premis minor menyatakan Budi adalah siswa, maka berlaku modus ponens.",
      "isBestAnswer": false,
      "upvoteCount": 1,
      "createdAt": "2026-11-21T04:02:00.000Z",
      "updatedAt": "2026-11-21T04:02:00.000Z",
      "author": {
        "id": 3,
        "uuid": "u3-uuid",
        "username": "budi",
        "profile": { "fullName": "Budi Santoso", "avatarUrl": "...", "reputationPoints": 20 }
      },
      "childReplies": [
        {
          "id": 6,
          "uuid": "rep-uuid-6",
          "threadId": 1,
          "authorId": 2,
          "parentReplyId": 5,
          "content": "Terima kasih, sekarang paham!",
          "isBestAnswer": false,
          "upvoteCount": 0,
          "createdAt": "2026-11-21T04:03:00.000Z",
          "updatedAt": "2026-11-21T04:03:00.000Z",
          "author": { "...": "..." },
          "childReplies": []
        }
      ]
    }
  ]
}
```

---

### 1.3 `POST /discussions` — All 12 `(category, tryoutQuestionId, lessonId)` Rules & Bounty Lock

- **Request Body (`CreateDiscussionDto`)**:
  - `title`: trimmed `@IsString()`, `@IsNotEmpty({ message: 'Judul diskusi tidak boleh kosong' })`, `@MaxLength(191, { message: 'Judul diskusi maksimal 191 karakter' })`
  - `content`: trimmed `@IsString()`, `@IsNotEmpty({ message: 'Konten diskusi tidak boleh kosong' })`
  - `category?`: `DiscussionCategory` (defaults to `'GENERAL'`)
  - `tryoutQuestionId?`: `number | null` (`@IsInt()`, `@Min(1)`, `@Max(2147483647)`)
  - `lessonId?`: `number | null` (`@IsInt()`, `@Min(1)`, `@Max(2147483647)`)
  - `bountyCoins?`: `number` (`@IsInt()`, `@Min(0)`, `@Max(2147483647)`, defaults to `0`). If `> 0`, atomically locks coins from caller's `CoinWallet` inside the creation `$transaction` (rejects with `400` if `amount` or resulting `lockedBalance` exceeds `2,147,483,647`).

- **Complete 12-Rule Matrix (evaluated in strict precedence order)**:

| # | `category` | `tryoutQuestionId` | `lessonId` | Result / Exact Error Message |
|---|---|---|---|---|
| 1 | `GENERAL` | `null` | `null` | **Allowed** — creates general thread |
| 2 | `GENERAL` | `<int>` | `null` | `400`: `"Kategori GENERAL tidak dapat ditautkan ke soal tryout atau materi pelajaran"` |
| 3 | `GENERAL` | `null` | `<int>` | `400`: `"Kategori GENERAL tidak dapat ditautkan ke soal tryout atau materi pelajaran"` |
| 4 | `GENERAL` | `<int>` | `<int>` | `400`: `"Diskusi hanya dapat ditautkan ke satu sumber (soal tryout atau materi)"` |
| 5 | `TRYOUT_QUESTION` | `null` | `null` | `400`: `"tryoutQuestionId wajib diisi untuk kategori TRYOUT_QUESTION"` |
| 6 | `TRYOUT_QUESTION` | `<int>` | `null` | **Allowed** if `TryoutQuestion` active; else `404`: `"Soal tryout tidak ditemukan"` |
| 7 | `TRYOUT_QUESTION` | `null` | `<int>` | `400`: `"Kategori TRYOUT_QUESTION tidak dapat ditautkan ke materi pelajaran"` |
| 8 | `TRYOUT_QUESTION` | `<int>` | `<int>` | `400`: `"Diskusi hanya dapat ditautkan ke satu sumber (soal tryout atau materi)"` |
| 9 | `COURSE_LESSON` | `null` | `null` | `400`: `"lessonId wajib diisi untuk kategori COURSE_LESSON"` |
| 10 | `COURSE_LESSON` | `<int>` | `null` | `400`: `"Kategori COURSE_LESSON tidak dapat ditautkan ke soal tryout"` |
| 11 | `COURSE_LESSON` | `null` | `<int>` | **Allowed** if `LessonMaterial` active; else `404`: `"Materi pelajaran tidak ditemukan"` |
| 12 | `COURSE_LESSON` | `<int>` | `<int>` | `400`: `"Diskusi hanya dapat ditautkan ke satu sumber (soal tryout atau materi)"` |

---

### 1.4 `POST /discussions/:id/replies`

- **Request Body (`CreateReplyDto`)**: `content` (`@IsNotEmpty({ message: 'Isi balasan tidak boleh kosong' })`), `parentReplyId?` (`@IsInt()`, `@Min(1)`, `@Max(2147483647)`).
- **Behavior**:
  - Validates thread exists & `deletedAt === null`.
  - If `parentReplyId` is given, verifies parent reply exists (`deletedAt === null`) and belongs to the same thread.
  - Sends a `DISCUSSION` notification to `thread.authorId` when `replierId !== thread.authorId`.

---

### 1.5 `POST /discussions/replies/:replyId/vote`

- **HTTP Status**: **`200 OK`** (`@HttpCode(HttpStatus.OK)`)
- **Behavior**:
  - Forbids self-voting (`reply.authorId === userId`).
  - Uses row locking (`FOR UPDATE`) + `DiscussionVote` (`@@unique([replyId, userId])`) inside `$transaction`:
    - First vote -> creates vote, `upvoteCount + 1`, author reputation `+1`, returns `{ "voted": true, "upvoteCount": 1 }`.
    - Second vote (toggle off) -> deletes vote, `upvoteCount - 1`, author reputation `-1`, returns `{ "voted": false, "upvoteCount": 0 }`.

---

### 1.6 `POST /discussions/:id/best-answer/:replyId`

- **HTTP Status**: **`200 OK`** (`@HttpCode(HttpStatus.OK)`)
- **Behavior**:
  - Only the thread author may call this (`403` otherwise).
  - Forbids selecting one's own reply (`400`: `"Tidak dapat memilih balasan sendiri sebagai jawaban terbaik"`).
  - Atomic Compare-And-Swap (`updateMany` where `isResolved: false, deletedAt: null`) ensures a bounty can never be double-claimed.
  - Marks `reply.isBestAnswer = true`.
  - If `bountyCoins > 0`, ensures target wallet and transfers locked coins via `WalletService.transferLockedCoin` (description: `` `Hadiah bounty diskusi #${thread.id}` ``).
  - Awards `+15` reputation points to the reply author.
  - Sends `DISCUSSION` notification to the reply author.
- **Response Example (`200 OK`)**:
```json
{
  "message": "Jawaban terbaik berhasil dipilih",
  "threadId": 1,
  "bestReplyId": 5,
  "bountyCoinsAwarded": 50,
  "reputationAwarded": 15
}
```

---

### 1.7 `DELETE /discussions/:id`

- **Authorization**: Thread author or `Role.ADMIN` (`403` otherwise).
- **Behavior**: Soft-deletes thread via atomic CAS (`deletedAt = new Date()`). If `bountyCoins > 0` and `!isResolved`, atomically unlocks coins back to the thread author's available `balance`.
- **Response Example (`200 OK`)**:
```json
{
  "message": "Diskusi berhasil dihapus",
  "id": 1,
  "unlockedBountyCoins": 50
}
```

---

### 1.8 Discussion Error Cases (Exact Indonesian Messages)

- `400`: `"Judul diskusi tidak boleh kosong"`, `"Judul diskusi maksimal 191 karakter"`, `"Konten diskusi tidak boleh kosong"`, `"Isi balasan tidak boleh kosong"`
- `400`: All category/link messages in §1.3 table above
- `400`: `"Balasan induk tidak berasal dari diskusi ini"`
- `400`: `"Tidak dapat memberikan vote pada balasan sendiri"`
- `400`: `"Gagal memproses vote balasan"`
- `400`: `"Balasan tidak berasal dari diskusi ini"`
- `400`: `"Tidak dapat memilih balasan sendiri sebagai jawaban terbaik"`
- `400`: `"Diskusi sudah memiliki jawaban terbaik atau telah dihapus"`
- `400` (from `WalletService`): `"Jumlah koin yang dikunci melebihi batas maksimum"`, `"Saldo koin tidak mencukupi untuk dikunci"`, `"Saldo terkunci tidak mencukupi untuk dibuka"`, `"Saldo terkunci tidak mencukupi"`
- `403`: `"Hanya pemilik diskusi yang dapat memilih jawaban terbaik"`
- `403`: `"Anda tidak memiliki akses untuk menghapus diskusi ini"`
- `404`: `"Diskusi tidak ditemukan"`, `"Soal tryout tidak ditemukan"`, `"Materi pelajaran tidak ditemukan"`, `"Balasan induk tidak ditemukan"`, `"Balasan diskusi tidak ditemukan"`

---

## 2. Global Chat — REST + Socket.IO (`/chat`) (`@ApiTags('Global Chat')`)

### Room Normalization Rule
- Arbitrary room strings are supported (case-preserved, trimmed, max **191** characters), e.g., `'GLOBAL'`, `'UTBK'`, `'course-1'`, `'tryout-42'`.
- Empty, `null`, or omitted `room` always defaults to **`'GLOBAL'`**.

### 2.1 REST Endpoints (All `JwtAuthGuard`)

| Method | Path | Status | Purpose | Side Effect |
|---|---|---|---|---|
| `GET` | `/chat/messages` | `200` | Cursor-paginated history (`room`, `limit`, `beforeId`) | None |
| `POST` | `/chat/messages` | `201` | Send chat message via HTTP | Emits `newMessage` to `/chat` room |
| `DELETE` | `/chat/messages/:id` | `200` | Soft delete by sender or `ADMIN` | Emits `messageDeleted` to `/chat` room |

- **`GET /chat/messages` Query (`QueryChatMessagesDto`)**:
  - `room? = 'GLOBAL'` (`@MaxLength(191)`)
  - `limit? = 50` (`@Min(1)`, `@Max(100)` — **enforced** by `ValidationPipe`, returns `400` if `limit > 100`)
  - `beforeId?` (`@IsInt()`, `@Min(1)`, `@Max(2147483647)` — cursor `id < beforeId` for loading older messages)
- **`POST /chat/messages` Body (`SendChatMessageDto`)**:
  - `room? = 'GLOBAL'` (`@MaxLength(191)`), `message` (non-empty trimmed string), `replyToId?` (`@IsInt()`, `@Min(1)`, `@Max(2147483647)`, nullable; target message must exist in the **same `room`**, otherwise `400`: `"Pesan yang dibalas tidak berada di room yang sama"`).
- **Order & Projection**: Returns messages in **ascending chronological order (oldest -> newest)**. If a referenced `replyTo` message was soft-deleted (`deletedAt !== null`), `replyTo` is projected as `null`.
- **`GET /chat/messages` Response Example (`200 OK`)**:
```json
{
  "room": "GLOBAL",
  "data": [
    {
      "id": 10,
      "uuid": "chat-uuid-10",
      "room": "GLOBAL",
      "message": "Semangat belajar semuanya!",
      "senderId": 2,
      "replyToId": null,
      "createdAt": "2026-11-21T04:20:00.000Z",
      "sender": {
        "id": 2,
        "uuid": "u2-uuid",
        "username": "siti",
        "role": "USER",
        "profile": {
          "fullName": "Siti Aminah",
          "avatarUrl": "...",
          "reputationPoints": 12
        }
      },
      "replyTo": null
    }
  ],
  "hasMore": false
}
```
- **`DELETE /chat/messages/:id` Response (`200 OK`)**:
```json
{
  "message": "Pesan chat berhasil dihapus",
  "id": 10,
  "uuid": "chat-uuid-10",
  "room": "GLOBAL"
}
```

### 2.2 Socket.IO Gateway (`namespace: '/chat'`)

- **Connection & JWT Auth**:
  - Connect to `<BASE_URL>/chat` with `auth: { token }` (raw JWT or `"Bearer <token>"`) or `extraHeaders: { Authorization: "Bearer <token>" }`. If `auth.token` is blank or `"Bearer "` with no token, the gateway falls back to `headers.authorization`.
  - Handshake authentication runs in Socket.IO namespace middleware (`server.use`) **before** `connect`: on invalid/missing token, the connection is rejected with **`connect_error`** (`err.message`: `"Token autentikasi tidak ditemukan"` or `"Token tidak valid atau telah kedaluwarsa"`) and no `connect` event is emitted.
  - On valid JWT, server sets `client.data.user` and **auto-joins `'GLOBAL'`** before completing `connect` (no `joinedRoom` event is emitted on initial auto-join).

- **Client -> Server Events (with optional Socket.IO Ack callback)**:

| Event | Payload | Ack Return (`ChatSocketAck`) | Server Broadcast |
|---|---|---|---|
| `joinRoom` | `{ room?: string }` | `{ status: 'ok', room }` | Emits `joinedRoom` `{ room }` to caller |
| `sendMessage` | `{ room?: string, message: string, replyToId?: number \| null }` | `{ status: 'ok', data: ChatMessageItem }` | Broadcasts `newMessage` (`ChatMessageItem`) to `room` |
| `typing` | `{ room?: string, isTyping?: boolean }` | `{ status: 'ok', room, isTyping }` | Broadcasts `userTyping` to `room` **excluding sender** |

- **Server -> Client Events**:
  - `joinedRoom`: `{ room: string }`
  - `newMessage`: `ChatMessageItem` (triggered by both WS `sendMessage` and REST `POST /chat/messages`)
  - `messageDeleted`: `{ id: number, uuid: string, room: string }` (triggered by REST `DELETE /chat/messages/:id`)
  - `userTyping`: `{ userId: number, uuid: string, username: string, room: string, isTyping: boolean }`
  - `error`: `{ message: string }`

- **Chat Error Messages (REST & WebSocket)**:
  - `400` / WS `error`: `"Pesan chat tidak boleh kosong"`, `"Nama room maksimal 191 karakter"`, `"Pesan yang dibalas tidak berada di room yang sama"`
  - WS handshake `connect_error`: `"Token autentikasi tidak ditemukan"`, `"Token tidak valid atau telah kedaluwarsa"`
  - WS validation errors: `"Payload joinRoom tidak valid"`, `"Payload sendMessage tidak valid"`, `"Payload typing tidak valid"`, `"Nama room harus berupa string"`, `"replyToId harus berupa bilangan bulat positif"`, `"isTyping harus berupa boolean"`, `"Autentikasi WebSocket diperlukan"`
  - `403`: `"Anda tidak memiliki akses untuk menghapus pesan ini"`
  - `404`: `"Pesan yang dibalas tidak ditemukan"`, `"Pesan chat tidak ditemukan"`

---

## 3. Notifications (`@ApiTags('Notifications')`)

All `/notifications/*` routes require `JwtAuthGuard`.

| Method | Path | Status | Guard | Purpose |
|---|---|---|---|---|
| `GET` | `/notifications` | `200` | `JwtAuthGuard` | Paginated list (`unreadOnly?`, `page=1` max `1000000`, `limit=20` max `2147483647` clamped max `100`; blank params normalize to defaults) |
| `GET` | `/notifications/unread-count` | `200` | `JwtAuthGuard` | `{ unreadCount: number }` for navbar badge |
| `PATCH` | `/notifications/read-all` | `200` | `JwtAuthGuard` | Marks all unread notifications read |
| `PATCH` | `/notifications/:id/read` | `200` | `JwtAuthGuard` | Marks one notification read (idempotent `readAt`) |

### Notification Triggers (`DiscussionModule`)
`NotificationType` values are `'SYSTEM' | 'ANNOUNCEMENT' | 'COURSE' | 'TRYOUT' | 'TRANSACTION' | 'DISCUSSION'` (note: there is **no** `'CHAT'` enum value).
1. **New Reply** (when `replierId !== thread.authorId`):
   - `notificationType`: `'DISCUSSION'`
   - `title`: `"Balasan Baru di Diskusi Anda"`
   - `message`: `` `Seseorang membalas diskusi "${thread.title}"` ``
   - `targetUrl`: `` `/discussions/${thread.id}` ``
2. **Best Answer Selected**:
   - `notificationType`: `'DISCUSSION'`
   - `title`: `"Jawaban Terbaik Dipilih!"`
   - `message`: `` `Balasan Anda dipilih sebagai jawaban terbaik di "${thread.title}" dan menerima ${bountyCoins} koin bounty` `` (or without bounty suffix if `bountyCoins === 0`)
   - `targetUrl`: `` `/discussions/${thread.id}` ``

### Response Examples & Errors

- **`GET /notifications/unread-count` (`200 OK`)**: `{ "unreadCount": 3 }`
- **`PATCH /notifications/read-all` (`200 OK`)**:
  ```json
  {
    "message": "Semua notifikasi ditandai telah dibaca",
    "updatedCount": 3
  }
  ```
- **Error Cases**:
  - `403 Forbidden`: `"Anda tidak memiliki akses ke notifikasi ini"`
  - `404 Not Found`: `"Notifikasi tidak ditemukan"`
