# BelajarKita Backend API — Complete Frontend Documentation Suite

Welcome to the frontend integration reference for **BelajarKita** (NestJS 12 + Prisma 7 + MariaDB/MySQL + Socket.IO), targeting a **React + Vite (TypeScript SPA)** client.

- **OpenAPI 3.0.0 Spec (runtime-generated from NestJS Swagger)**: [`docs/openapi.json`](./openapi.json) (`69` paths, `97` HTTP operations, `42` schemas, `12` tags)
- **Standalone TypeScript Contract**: [`docs/FRONTEND_TYPES.ts`](./FRONTEND_TYPES.ts) (zero external imports; check via `bun x tsc --noEmit --ignoreConfig --strict docs/FRONTEND_TYPES.ts`)
- **React + Vite Integration Guide**: [`docs/REACT_VITE_INTEGRATION.md`](./REACT_VITE_INTEGRATION.md)
- **Interactive Swagger UI (when backend runs)**: `GET http://localhost:3000/api`

---

## 1. Domain Guides

| Guide | Modules Covered | Operations |
|---|---|---|
| [`docs/api/01-auth-and-user.md`](./api/01-auth-and-user.md) | `Auth`, `User & Profile`, DiceBear v9 Avatar system | 14 |
| [`docs/api/02-wallet-and-catalog.md`](./api/02-wallet-and-catalog.md) | `Wallet & Coin`, `Coin Package`, `Membership Plan` | 18 |
| [`docs/api/03-lms-courses-and-lessons.md`](./api/03-lms-courses-and-lessons.md) | `Courses`, `Lesson & Learning` (5 content blocks + progress %) | 24 |
| [`docs/api/04-cbt-tryout-and-attempts.md`](./api/04-cbt-tryout-and-attempts.md) | `Tryout & CBT`, `Tryout Attempts` (exam runner, autosave, scoring, leaderboard) | 27 |
| [`docs/api/05-discussion-chat-and-notifications.md`](./api/05-discussion-chat-and-notifications.md) | `Discussion Q&A`, `Global Chat` (REST + Socket.IO `/chat`), `Notifications` | 14 REST + WS |

---

## 2. React + Vite Setup: CORS vs Dev Proxy

The backend enables CORS globally (`src/main.ts` + `src/common/utils/cors.util.ts`) and on the Socket.IO `/chat` gateway:
- If `CORS_ORIGIN` is set in backend `.env` (comma-separated, e.g. `http://localhost:5173,https://app.belajarkita.id`), those exact trimmed origins are allowed.
- If `CORS_ORIGIN` is unset or empty, the backend uses `origin: true` (reflects any request origin).
- `credentials: true` is always enabled.

**Two supported React + Vite setups**:
1. **Direct CORS (recommended for production & standard dev)**:
   - Set `VITE_API_URL=http://localhost:3000` in `.env.local`.
   - Use `withCredentials: true` on Axios (or `credentials: 'include'` on `fetch`) and connect `socket.io-client` to `${VITE_API_URL}/chat`.
2. **Vite Dev Proxy (same-origin dev)**:
   - Set `VITE_API_URL=/api` and proxy `/api` (stripping the `/api` prefix because NestJS has **no global `/api` route prefix**; `/api` on the backend hosts Swagger UI) and `/socket.io` (`ws: true`). See [`docs/REACT_VITE_INTEGRATION.md`](./REACT_VITE_INTEGRATION.md) for the exact `vite.config.ts`.

---

## 3. Core API Conventions & Quirks

### 3.1 Dual ID Convention (`id` integer vs `uuid` string)
Every database model carries both an auto-increment `id: number` and a `uuid: string`.
- **All `:id` / `:courseId` / `:lessonId` / `:replyId` path parameters expect the integer `id`** (`ParseIntPipe`).
- **Only 3 exceptions** use non-integer identifiers:
  1. `GET /user/public/:uuid` — user `uuid` string
  2. `GET /courses/:slug` — course `slug` string
  3. `POST /wallet/transfer-locked` body field `targetWalletUuid` — recipient `CoinWallet.uuid` string

### 3.2 Global Strict `ValidationPipe`
NestJS runs `new ValidationPipe({ whitelist: true, transform: true, forbidNonWhitelisted: true })`:
- Any unknown JSON body field or unknown query param triggers **`400 Bad Request`** (`"property <key> should not exist"`).
- **Known Backend Defect (`POST /user`)**: `CreateUserDto` has Swagger `@ApiProperty` decorators only and **no `class-validator` decorators**, so `POST /user` rejects `{ username, email, password, role }` with `400`. Use `POST /auth/register` to create accounts.

### 3.3 HTTP Status Overrides & Quirks
- `POST /auth/login` and `POST /user/:id/reputation` return **`201 Created`** (no `@HttpCode(200)` on controller, even though `@ApiResponse({ status: 200 })` is in Swagger).
- `11` `POST` endpoints explicitly override status to **`200 OK`** via `@HttpCode(HttpStatus.OK)`:
  - `POST /wallet/lock`, `POST /wallet/unlock`, `POST /wallet/transfer-locked`
  - `POST /courses/:courseId/modules/reorder`, `POST /lessons/:lessonId/blocks/reorder`
  - `POST /lessons/:lessonId/progress`, `POST /lessons/:lessonId/complete`
  - `POST /attempts/:id/answers`, `POST /attempts/:id/submit`
  - `POST /discussions/replies/:replyId/vote`, `POST /discussions/:id/best-answer/:replyId`
- `CoinWallet.balance` is Prisma `@db.Decimal(12, 2)` and serializes as a JSON **`string`** (e.g. `"0"`, `"150.5"`), while `lockedBalance` is a JSON **`number`**.
- `GET /user/:id` (Admin) returns the raw Prisma `User` object including `passwordHash`.
- `UpdateProgramDto`, `UpdatePackageDto`, `UpdateSubtestDto` use `@nestjs/mapped-types` `PartialType` (so `docs/openapi.json` emits empty `properties: {}` for those 3 PATCH bodies, though runtime `ValidationPipe` validates all optional fields).

### 3.4 Pagination & Response Shape Matrix

| Pattern | Endpoints |
|---|---|
| `{ data, total, page, limit, totalPages }` | `GET /user`, `GET /tryouts/programs`, `GET /tryouts/packages`, `GET /attempts/my-attempts`, `GET /notifications`, `GET /discussions` |
| `{ data, rankings, total, page, limit, totalPages }` | `GET /tryouts/packages/:id/leaderboard` |
| `{ data, items, total, page, limit }` *(no `totalPages`)* | `GET /courses` |
| `{ items, total, page, limit }` *(no `totalPages`)* | `GET /wallet/transactions`, `GET /coin-packages/admin`, `GET /memberships/admin` |
| Raw unwrapped array `T[]` | `GET /coin-packages`, `GET /memberships`, `GET /courses/:courseId/modules`, `GET /tryouts/packages/:packageId/subtests`, `GET /tryouts/subtests/:subtestId/questions`, `GET /attempts/:id/answers`, `GET /courses/:courseId/my-progress` |
| Cursor chat `{ room, data, hasMore }` | `GET /chat/messages` (ordered oldest -> newest) |

---

## 4. Complete Route Map (97 HTTP Operations / 69 Paths + Socket.IO)

### Auth (`Auth`) — 3 ops
| Method | Path | Status | Guard |
|---|---|---|---|
| `POST` | `/auth/register` | `201` | Public |
| `POST` | `/auth/login` | `201` | Public |
| `GET` | `/auth/me` | `200` | `JwtAuthGuard` |

### User & Profile (`User & Profile`) — 11 ops
| Method | Path | Status | Guard |
|---|---|---|---|
| `GET` | `/user/profile` | `200` | `JwtAuthGuard` |
| `PATCH` | `/user/profile` | `200` | `JwtAuthGuard` |
| `PATCH` | `/user/avatar` | `200` | `JwtAuthGuard` |
| `PATCH` | `/user/change-password` | `200` | `JwtAuthGuard` |
| `PATCH` | `/user/change-email` | `200` | `JwtAuthGuard` |
| `DELETE` | `/user/account` | `200` | `JwtAuthGuard` |
| `GET` | `/user/public/:uuid` | `200` | Public |
| `POST` | `/user/:id/reputation` | `201` | `JwtAuthGuard`, `ADMIN` |
| `GET` | `/user` | `200` | `JwtAuthGuard`, `ADMIN` |
| `POST` | `/user` | `201` | `JwtAuthGuard`, `ADMIN` *(see §3.2)* |
| `GET` | `/user/:id` | `200` | `JwtAuthGuard`, `ADMIN` |

### Wallet & Coin (`Wallet & Coin`) — 6 ops
| Method | Path | Status | Guard |
|---|---|---|---|
| `GET` | `/wallet/me` | `200` | `JwtAuthGuard` |
| `POST` | `/wallet/topup` | `201` | `JwtAuthGuard` |
| `POST` | `/wallet/lock` | `200` | `JwtAuthGuard` |
| `POST` | `/wallet/unlock` | `200` | `JwtAuthGuard` |
| `POST` | `/wallet/transfer-locked` | `200` | `JwtAuthGuard` |
| `GET` | `/wallet/transactions` | `200` | `JwtAuthGuard` |

### Coin Package (`Coin Package`) — 6 ops
| Method | Path | Status | Guard |
|---|---|---|---|
| `GET` | `/coin-packages` | `200` | Public |
| `GET` | `/coin-packages/admin` | `200` | `JwtAuthGuard`, `ADMIN` |
| `GET` | `/coin-packages/:id` | `200` | Public |
| `POST` | `/coin-packages` | `201` | `JwtAuthGuard`, `ADMIN` |
| `PATCH` | `/coin-packages/:id` | `200` | `JwtAuthGuard`, `ADMIN` |
| `DELETE` | `/coin-packages/:id` | `200` | `JwtAuthGuard`, `ADMIN` |

### Membership Plan (`Membership Plan`) — 6 ops
| Method | Path | Status | Guard |
|---|---|---|---|
| `GET` | `/memberships` | `200` | Public |
| `GET` | `/memberships/admin` | `200` | `JwtAuthGuard`, `ADMIN` |
| `GET` | `/memberships/:id` | `200` | Public |
| `POST` | `/memberships` | `201` | `JwtAuthGuard`, `ADMIN` |
| `PATCH` | `/memberships/:id` | `200` | `JwtAuthGuard`, `ADMIN` |
| `DELETE` | `/memberships/:id` | `200` | `JwtAuthGuard`, `ADMIN` |

### Courses & Modules (`Courses`) — 11 ops
| Method | Path | Status | Guard |
|---|---|---|---|
| `GET` | `/courses` | `200` | Public |
| `GET` | `/courses/id/:id` | `200` | Public |
| `GET` | `/courses/:slug` | `200` | Public |
| `POST` | `/courses` | `201` | `JwtAuthGuard`, `ADMIN` |
| `PATCH` | `/courses/:id` | `200` | `JwtAuthGuard`, `ADMIN` |
| `DELETE` | `/courses/:id` | `200` | `JwtAuthGuard`, `ADMIN` |
| `POST` | `/courses/:courseId/modules` | `201` | `JwtAuthGuard`, `ADMIN` |
| `GET` | `/courses/:courseId/modules` | `200` | Public |
| `POST` | `/courses/:courseId/modules/reorder` | `200` | `JwtAuthGuard`, `ADMIN` |
| `PATCH` | `/courses/:courseId/modules/:moduleId` | `200` | `JwtAuthGuard`, `ADMIN` |
| `DELETE` | `/courses/:courseId/modules/:moduleId` | `200` | `JwtAuthGuard`, `ADMIN` |

### Lesson, Blocks & Progress (`Lesson & Learning`) — 13 ops
| Method | Path | Status | Guard |
|---|---|---|---|
| `POST` | `/modules/:moduleId/lessons` | `201` | `JwtAuthGuard`, `ADMIN` |
| `GET` | `/lessons/:id` | `200` | Public |
| `PATCH` | `/lessons/:id` | `200` | `JwtAuthGuard`, `ADMIN` |
| `DELETE` | `/lessons/:id` | `200` | `JwtAuthGuard`, `ADMIN` |
| `POST` | `/lessons/:lessonId/blocks` | `201` | `JwtAuthGuard`, `ADMIN` |
| `POST` | `/lessons/:lessonId/blocks/reorder` | `200` | `JwtAuthGuard`, `ADMIN` |
| `PATCH` | `/lessons/:lessonId/blocks/:blockId` | `200` | `JwtAuthGuard`, `ADMIN` |
| `DELETE` | `/lessons/:lessonId/blocks/:blockId` | `200` | `JwtAuthGuard`, `ADMIN` |
| `POST` | `/lessons/:lessonId/progress` | `200` | `JwtAuthGuard` |
| `PATCH` | `/lessons/:lessonId/progress` | `200` | `JwtAuthGuard` |
| `POST` | `/lessons/:lessonId/complete` | `200` | `JwtAuthGuard` |
| `GET` | `/courses/:courseId/progress` | `200` | `JwtAuthGuard` |
| `GET` | `/courses/:courseId/my-progress` | `200` | `JwtAuthGuard` |

### Tryout & CBT (`Tryout & CBT`) — 19 ops
| Method | Path | Status | Guard |
|---|---|---|---|
| `GET` | `/tryouts/programs` | `200` | Public |
| `POST` | `/tryouts/programs` | `201` | `JwtAuthGuard`, `ADMIN` |
| `PATCH` | `/tryouts/programs/:id` | `200` | `JwtAuthGuard`, `ADMIN` |
| `GET` | `/tryouts/packages` | `200` | Public |
| `GET` | `/tryouts/packages/:id` | `200` | Public |
| `POST` | `/tryouts/packages` | `201` | `JwtAuthGuard`, `ADMIN` |
| `PATCH` | `/tryouts/packages/:id` | `200` | `JwtAuthGuard`, `ADMIN` |
| `DELETE` | `/tryouts/packages/:id` | `200` | `JwtAuthGuard`, `ADMIN` |
| `POST` | `/tryouts/packages/:packageId/start` | `201` | `JwtAuthGuard` |
| `GET` | `/tryouts/packages/:id/leaderboard` | `200` | Public |
| `POST` | `/tryouts/packages/:packageId/subtests` | `201` | `JwtAuthGuard`, `ADMIN` |
| `GET` | `/tryouts/packages/:packageId/subtests` | `200` | Public |
| `PATCH` | `/tryouts/subtests/:id` | `200` | `JwtAuthGuard`, `ADMIN` |
| `DELETE` | `/tryouts/subtests/:id` | `200` | `JwtAuthGuard`, `ADMIN` |
| `POST` | `/tryouts/subtests/:subtestId/questions` | `201` | `JwtAuthGuard`, `ADMIN` |
| `GET` | `/tryouts/subtests/:subtestId/questions` | `200` | Public |
| `PATCH` | `/tryouts/questions/:id` | `200` | `JwtAuthGuard`, `ADMIN` |
| `DELETE` | `/tryouts/questions/:id` | `200` | `JwtAuthGuard`, `ADMIN` |
| `PATCH` | `/tryouts/options/:id` | `200` | `JwtAuthGuard`, `ADMIN` |

### Tryout Attempts (`Tryout Attempts`) — 8 ops
| Method | Path | Status | Guard |
|---|---|---|---|
| `POST` | `/attempts/start` | `201` | `JwtAuthGuard` |
| `GET` | `/attempts/my-attempts` | `200` | `JwtAuthGuard` |
| `GET` | `/attempts/:id` | `200` | `JwtAuthGuard` |
| `GET` | `/attempts/:id/exam` | `200` | `JwtAuthGuard` |
| `POST` | `/attempts/:id/answers` | `200` | `JwtAuthGuard` |
| `GET` | `/attempts/:id/answers` | `200` | `JwtAuthGuard` |
| `POST` | `/attempts/:id/submit` | `200` | `JwtAuthGuard` |
| `GET` | `/attempts/:id/review` | `200` | `JwtAuthGuard` |

### Notifications (`Notifications`) — 4 ops
| Method | Path | Status | Guard |
|---|---|---|---|
| `GET` | `/notifications` | `200` | `JwtAuthGuard` |
| `GET` | `/notifications/unread-count` | `200` | `JwtAuthGuard` |
| `PATCH` | `/notifications/read-all` | `200` | `JwtAuthGuard` |
| `PATCH` | `/notifications/:id/read` | `200` | `JwtAuthGuard` |

### Discussion Q&A (`Discussion Q&A`) — 7 ops
| Method | Path | Status | Guard |
|---|---|---|---|
| `GET` | `/discussions` | `200` | Public |
| `POST` | `/discussions/replies/:replyId/vote` | `200` | `JwtAuthGuard` |
| `GET` | `/discussions/:id` | `200` | Public |
| `POST` | `/discussions` | `201` | `JwtAuthGuard` |
| `POST` | `/discussions/:id/replies` | `201` | `JwtAuthGuard` |
| `POST` | `/discussions/:id/best-answer/:replyId` | `200` | `JwtAuthGuard` |
| `DELETE` | `/discussions/:id` | `200` | `JwtAuthGuard` |

### Global Chat (`Global Chat`) — 3 REST ops + Socket.IO `/chat`
| Transport | Event / Path | Status | Guard |
|---|---|---|---|
| REST | `GET /chat/messages` | `200` | `JwtAuthGuard` |
| REST | `POST /chat/messages` | `201` | `JwtAuthGuard` |
| REST | `DELETE /chat/messages/:id` | `200` | `JwtAuthGuard` |
| WS `/chat` | Client -> Server: `joinRoom`, `sendMessage`, `typing` | Ack | JWT handshake (`auth.token` / `Authorization`) |
| WS `/chat` | Server -> Client: `joinedRoom`, `newMessage`, `messageDeleted`, `userTyping`, `error`, `connect_error` | Push | — |

---

## 5. Comprehensive Backend Error Dictionary

All strings below are **exact quotes** thrown by NestJS controllers, services, DTOs, and guards (`src/**/*.ts`).

### `400 Bad Request`
- **User**:
  - `"Kata sandi baru tidak boleh sama dengan kata sandi lama"`
- **Wallet**:
  - `"Jumlah koin harus lebih besar dari 0"`
  - `"Jumlah koin yang dikunci melebihi batas maksimum"`
  - `"Saldo tidak mencukupi"`
  - `"Saldo koin tidak mencukupi untuk dikunci"`
  - `"Saldo terkunci tidak mencukupi untuk dibuka"`
  - `"Dompet tujuan tidak valid atau tidak ditemukan"`
  - `"Tidak dapat mentransfer ke dompet sendiri"`
  - `"Saldo terkunci tidak mencukupi"`
- **Course & Module**:
  - `"Slug harus berformat kebab-case valid (hanya huruf kecil, angka, dan tanda hubung)"`
  - `"Slug harus berformat kebab-case valid"`
  - `"orderedIds tidak boleh kosong"`
  - `"orderedIds tidak boleh mengandung ID duplikat"`
  - `"Terdapat modul yang tidak valid atau bukan milik kursus ini"`
- **Lesson & Progress (English)**:
  - `"Title is required"`
  - `"Invalid blockType enum"`
  - `"textContent is required for TEXT, CODE, and CALLOUT blocks"`
  - `"mediaUrl is required for IMAGE and VIDEO blocks"`
  - `"lastWatchedSecond must be an integer"`
  - `"lastWatchedSecond must be non-negative"`
  - `` `textContent is required for ${dto.blockType} block` ``
  - `` `mediaUrl is required for ${dto.blockType} block` ``
  - `"orderedIds cannot be empty"`
  - `"orderedIds cannot contain duplicate IDs"`
  - `` `Block with ID ${id} does not belong to lesson ${lessonId}` ``
- **Tryout & Attempt**:
  - `"Slug program tidak valid"`
  - `"Waktu berakhir (endTime) tidak boleh lebih awal dari startTime"`
  - `"Soal harus memiliki minimal satu pilihan jawaban"`
  - `"Soal MULTIPLE_CHOICE harus memiliki tepat satu pilihan jawaban yang benar"`
  - `"Soal COMPLEX_MULTIPLE_CHOICE harus memiliki minimal satu pilihan jawaban yang benar"`
  - `"Paket tryout tidak aktif"`
  - `"Paket tryout belum dimulai (not started)"`
  - `"Paket tryout telah berakhir (expired)"`
  - `"Sesi tryout sedang disiapkan, mohon tunggu"`
  - `"Attempt sudah disubmit dan jawaban tidak dapat diubah"`
  - `"Waktu habis (time limit exceeded)"`
  - `"Opsi tidak sesuai dengan soal"`
  - `"Soal tidak termasuk dalam paket tryout ini"`
  - `"Attempt sedang disubmit, mohon tunggu"`
  - `"Attempt sudah disubmit atau dievaluasi"`
- **Discussion**:
  - `"Judul diskusi tidak boleh kosong"`
  - `"Judul diskusi maksimal 191 karakter"`
  - `"Konten diskusi tidak boleh kosong"`
  - `"Isi balasan tidak boleh kosong"`
  - `"Diskusi hanya dapat ditautkan ke satu sumber (soal tryout atau materi)"`
  - `"Kategori GENERAL tidak dapat ditautkan ke soal tryout atau materi pelajaran"`
  - `"Kategori TRYOUT_QUESTION tidak dapat ditautkan ke materi pelajaran"`
  - `"tryoutQuestionId wajib diisi untuk kategori TRYOUT_QUESTION"`
  - `"Kategori COURSE_LESSON tidak dapat ditautkan ke soal tryout"`
  - `"lessonId wajib diisi untuk kategori COURSE_LESSON"`
  - `"Balasan induk tidak berasal dari diskusi ini"`
  - `"Tidak dapat memberikan vote pada balasan sendiri"`
  - `"Gagal memproses vote balasan"`
  - `"Balasan tidak berasal dari diskusi ini"`
  - `"Tidak dapat memilih balasan sendiri sebagai jawaban terbaik"`
  - `"Diskusi sudah memiliki jawaban terbaik atau telah dihapus"`
- **Chat (REST & WS `error`)**:
  - `"Pesan chat tidak boleh kosong"`
  - `"Nama room maksimal 191 karakter"`
  - `"Pesan yang dibalas tidak berada di room yang sama"`
  - `"Payload joinRoom tidak valid"`, `"Payload sendMessage tidak valid"`, `"Payload typing tidak valid"`
  - `"Nama room harus berupa string"`, `"replyToId harus berupa bilangan bulat positif"`, `"isTyping harus berupa boolean"`

### `401 Unauthorized`
- **JWT Guard & WS Handshake**:
  - `"Token autentikasi tidak ditemukan"` *(HTTP 401 & WS `connect_error`)*
  - `"Token tidak valid atau telah kedaluwarsa"` *(HTTP 401 & WS `connect_error`)*
  - `"Autentikasi WebSocket diperlukan"` *(WS `error` / ack)*
- **Auth & User**:
  - `"Kredensial login tidak valid"`
  - `"Akun Anda dinonaktifkan. Silakan hubungi admin"`
  - `"Kata sandi saat ini salah"`
  - `"Kata sandi verifikasi salah"`

### `403 Forbidden`
- **RolesGuard**:
  - `"Akses ditolak: role tidak memiliki wewenang"`
  - `` `Akses ditolak: membutuhkan role [${requiredRoles.join(', ')}]` `` (e.g., `"Akses ditolak: membutuhkan role [ADMIN]"`)
- **Attempt**:
  - `"Anda tidak memiliki akses ke attempt ini"`
  - `"Anda tidak memiliki akses ke ujian ini"`
  - `"Anda tidak memiliki akses untuk mensubmit attempt ini"`
  - `"Anda tidak memiliki akses ke review attempt ini"`
  - `"Attempt masih berlangsung; review dan kunci jawaban belum dapat diakses"`
- **Notification, Discussion, Chat**:
  - `"Anda tidak memiliki akses ke notifikasi ini"`
  - `"Hanya pemilik diskusi yang dapat memilih jawaban terbaik"`
  - `"Anda tidak memiliki akses untuk menghapus diskusi ini"`
  - `"Anda tidak memiliki akses untuk menghapus pesan ini"`

### `404 Not Found`
- **Auth & User**:
  - `"Pengguna tidak ditemukan"`
  - `"Profil pengguna tidak ditemukan"`
  - `"Profil tidak ditemukan"`
  - `` `Pengguna dengan ID ${id} tidak ditemukan` ``
- **Catalog**:
  - `` `Paket koin dengan ID ${id} tidak ditemukan` ``
  - `` `Paket membership dengan ID ${id} tidak ditemukan` ``
- **Course & Lesson**:
  - `` `Kursus dengan ID ${id} tidak ditemukan` ``
  - `` `Kursus dengan slug "${slug}" tidak ditemukan` ``
  - `` `Modul dengan ID ${moduleId} tidak ditemukan pada kursus ini` ``
  - `` `Course module with ID ${moduleId} not found` `` *(English)*
  - `` `Lesson with ID ${id} not found` `` *(English)*
  - `` `Block with ID ${blockId} not found under lesson ${lessonId}` `` *(English)*
  - `` `Course with ID ${courseId} not found` `` *(English)*
- **Tryout & Attempt**:
  - `` `Program belajar dengan ID ${id} tidak ditemukan` ``
  - `` `Paket tryout dengan ID ${id} tidak ditemukan` ``
  - `` `Subtes tryout dengan ID ${id} tidak ditemukan` ``
  - `` `Soal tryout dengan ID ${id} tidak ditemukan` ``
  - `` `Opsi jawaban dengan ID ${id} tidak ditemukan` ``
  - `` `Attempt dengan ID ${attemptId} tidak ditemukan` ``
  - `"Soal atau opsi jawaban tidak ditemukan"`
  - `` `Soal dengan ID ${dto.questionId} tidak ditemukan` ``
- **Notification, Discussion, Chat**:
  - `"Notifikasi tidak ditemukan"`
  - `"Diskusi tidak ditemukan"`
  - `"Soal tryout tidak ditemukan"`
  - `"Materi pelajaran tidak ditemukan"`
  - `"Balasan induk tidak ditemukan"`
  - `"Balasan diskusi tidak ditemukan"`
  - `"Pesan yang dibalas tidak ditemukan"`
  - `"Pesan chat tidak ditemukan"`

### `409 Conflict`
- **Auth & User**:
  - `"Username sudah digunakan"`
  - `"Email sudah digunakan"`
  - `"Email baru sudah digunakan pengguna lain"`
  - `"Username atau email sudah terdaftar"`
- **Course & Tryout**:
  - `"Slug kursus sudah digunakan"`
  - `"Gagal membuat kursus dengan slug unik"`
  - `"Slug program sudah digunakan"`
  - `"Nama atau slug program sudah digunakan"`
