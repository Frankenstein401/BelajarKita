# 01 — Authentication, User Profile & Avatar System

Covers **14 HTTP operations** across `AuthModule` (`@Controller('auth')`) and `UserModule` (`@Controller('user')`), plus the DiceBear v9 & UI Avatars helper conventions.

> **Global Pipe Reminder**: All endpoints run under NestJS `ValidationPipe({ whitelist: true, transform: true, forbidNonWhitelisted: true })`. Sending unknown JSON properties returns `400 Bad Request` (`property <name> should not exist`).

---

## 1. Auth Endpoints (`@ApiTags('Auth')`)

### 1.1 `POST /auth/register`

- **Auth / Guard**: Public
- **HTTP Status**: `201 Created`
- **Request Body (`RegisterDto`)**:

| Field | Type | Required | Validation Rules (`class-validator`) | Notes |
|---|---|---|---|---|
| `username` | `string` | Yes | `@IsString()`, `@IsNotEmpty()`, `@MinLength(3)` | Must be unique across all users |
| `email` | `string` | Yes | `@IsEmail()`, `@IsNotEmpty()` | Must be unique across all users |
| `password` | `string` | Yes | `@IsString()`, `@IsNotEmpty()`, `@MinLength(6)` | Hashed via bcrypt |
| `fullName` | `string` | No | `@IsString()`, `@IsOptional()` | Defaults to `username` if omitted or blank |

- **Request Example**:
```json
{
  "username": "kenstein",
  "email": "kenstein@example.com",
  "password": "password123",
  "fullName": "Ken Stein"
}
```

- **Response Example (`201 Created`)**:
  > Note: `wallet.balance` is a Prisma `Decimal` (`@db.Decimal(12, 2)`) and serializes as a JSON `string`.
```json
{
  "message": "Registrasi berhasil",
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "uuid": "6f32b8e0-5c5c-4c87-9f8e-2f448e3b9b11",
    "username": "kenstein",
    "email": "kenstein@example.com",
    "role": "USER",
    "profile": {
      "fullName": "Ken Stein",
      "avatarUrl": "https://api.dicebear.com/9.x/bottts/svg?seed=kenstein&backgroundColor=b6e3f4,c0aede,d1d4f9",
      "reputationPoints": 0
    },
    "wallet": {
      "balance": "0",
      "lockedBalance": 0
    }
  }
}
```

- **Error Cases**:
  - `409 Conflict`: `"Username sudah digunakan"`
  - `409 Conflict`: `"Email sudah digunakan"`
  - `400 Bad Request`: `class-validator` error array (e.g., invalid email, password < 6 chars, unknown field).

---

### 1.2 `POST /auth/login`

- **Auth / Guard**: Public
- **HTTP Status**: **`201 Created`**
  > **Important Status Code Note**: `AuthController.login` does **not** set `@HttpCode(HttpStatus.OK)`, so NestJS returns **HTTP `201 Created`** at runtime even though `@ApiResponse({ status: 200 })` appears in Swagger metadata. Treat any `2xx` (`200` or `201`) as success in Axios/Fetch.
- **Request Body (`LoginDto`)**:

| Field | Type | Required | Validation Rules | Notes |
|---|---|---|---|---|
| `identifier` | `string` | Yes | `@IsString()`, `@IsNotEmpty()` | Accepts either `username` or `email` |
| `password` | `string` | Yes | `@IsString()`, `@IsNotEmpty()` | Plaintext password |

- **Request Example**:
```json
{
  "identifier": "kenstein",
  "password": "password123"
}
```

- **Response Example (`201 Created`)**:
```json
{
  "message": "Login berhasil",
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "uuid": "6f32b8e0-5c5c-4c87-9f8e-2f448e3b9b11",
    "username": "kenstein",
    "email": "kenstein@example.com",
    "role": "USER",
    "profile": {
      "fullName": "Ken Stein",
      "avatarUrl": "https://api.dicebear.com/9.x/bottts/svg?seed=kenstein&backgroundColor=b6e3f4,c0aede,d1d4f9",
      "gradeLevel": null,
      "schoolName": null,
      "reputationPoints": 0
    },
    "wallet": {
      "balance": "0",
      "lockedBalance": 0
    }
  }
}
```

- **Error Cases**:
  - `401 Unauthorized`: `"Kredensial login tidak valid"` (unknown identifier, soft-deleted user, or wrong password)
  - `401 Unauthorized`: `"Akun Anda dinonaktifkan. Silakan hubungi admin"` (when `user.status === false`)

---

### 1.3 `GET /auth/me`

- **Auth / Guard**: `JwtAuthGuard` (`Authorization: Bearer <token>`)
- **HTTP Status**: `200 OK`
- **Response Example (`200 OK`)**:
```json
{
  "id": 1,
  "uuid": "6f32b8e0-5c5c-4c87-9f8e-2f448e3b9b11",
  "username": "kenstein",
  "email": "kenstein@example.com",
  "role": "USER",
  "status": true,
  "createdAt": "2026-11-21T03:00:00.000Z",
  "profile": {
    "id": 1,
    "uuid": "a1b2c3d4-...",
    "userId": 1,
    "fullName": "Ken Stein",
    "avatarUrl": "https://api.dicebear.com/9.x/bottts/svg?seed=kenstein&backgroundColor=b6e3f4,c0aede,d1d4f9",
    "noHandphone": null,
    "bio": null,
    "gradeLevel": null,
    "reputationPoints": 0,
    "schoolName": null,
    "createdAt": "2026-11-21T03:00:00.000Z",
    "updatedAt": "2026-11-21T03:00:00.000Z",
    "deletedAt": null
  },
  "wallet": {
    "id": 1,
    "uuid": "w1x2y3z4-...",
    "userId": 1,
    "balance": "0",
    "lockedBalance": 0,
    "createdAt": "2026-11-21T03:00:00.000Z",
    "updatedAt": "2026-11-21T03:00:00.000Z"
  }
}
```

- **Error Cases**:
  - `401 Unauthorized`: `"Token autentikasi tidak ditemukan"` / `"Token tidak valid atau telah kedaluwarsa"`
  - `404 Not Found`: `"Pengguna tidak ditemukan"`

---

## 2. User & Profile Endpoints (`@ApiTags('User & Profile')`)

### 2.1 `GET /user/profile`

- **Auth / Guard**: `JwtAuthGuard`
- **HTTP Status**: `200 OK`
- **Response Example (`200 OK`)**: Same `UserAccount` shape as `GET /auth/me` (`{ id, uuid, username, email, role, status, createdAt, profile, wallet }`).
- **Error Cases**:
  - `401 Unauthorized`: `"Token autentikasi tidak ditemukan"` / `"Token tidak valid atau telah kedaluwarsa"`
  - `404 Not Found`: `"Profil pengguna tidak ditemukan"`

---

### 2.2 `PATCH /user/profile`

- **Auth / Guard**: `JwtAuthGuard`
- **HTTP Status**: `200 OK`
- **Request Body (`UpdateProfileDto`)**:

| Field | Type | Required | Validation Rules |
|---|---|---|---|
| `fullName` | `string` | No | `@IsString()`, `@IsOptional()` |
| `noHandphone` | `string` | No | `@IsString()`, `@IsOptional()` |
| `bio` | `string` | No | `@IsString()`, `@IsOptional()`, `@MaxLength(500)` |
| `gradeLevel` | `string` | No | `@IsString()`, `@IsOptional()` |
| `schoolName` | `string` | No | `@IsString()`, `@IsOptional()` |

- **Request Example**:
```json
{
  "fullName": "Ken Stein Wijaya",
  "bio": "Pejuang UTBK SNBT 2027",
  "gradeLevel": "12 SMA",
  "schoolName": "SMAN 1 Jakarta"
}
```

- **Response Example (`200 OK`)**:
```json
{
  "message": "Profil berhasil diperbarui",
  "profile": {
    "id": 1,
    "uuid": "a1b2c3d4-...",
    "userId": 1,
    "fullName": "Ken Stein Wijaya",
    "avatarUrl": "https://api.dicebear.com/9.x/bottts/svg?seed=kenstein&backgroundColor=b6e3f4,c0aede,d1d4f9",
    "noHandphone": null,
    "bio": "Pejuang UTBK SNBT 2027",
    "gradeLevel": "12 SMA",
    "reputationPoints": 0,
    "schoolName": "SMAN 1 Jakarta",
    "createdAt": "2026-11-21T03:00:00.000Z",
    "updatedAt": "2026-11-21T03:05:00.000Z",
    "deletedAt": null
  }
}
```

- **Error Cases**:
  - `401 Unauthorized`: JWT guard errors
  - `404 Not Found`: `"Profil tidak ditemukan"`

---

### 2.3 `PATCH /user/avatar`

- **Auth / Guard**: `JwtAuthGuard`
- **HTTP Status**: `200 OK`
- **Request Body (`UpdateAvatarDto`)**:

| Field | Type | Required | Validation Rules |
|---|---|---|---|
| `avatarUrl` | `string` | No | `@IsUrl()`, `@IsOptional()` |
| `presetStyle` | `PresetAvatarStyle` | No | `@IsIn(['bottts', 'adventurer', 'lorelei', 'thumbs', 'notionists', 'pixel-art'])`, `@IsOptional()` |
| `presetSeed` | `string` | No | `@IsString()`, `@IsOptional()` |

- **Precedence Logic**:
  1. If `avatarUrl` is provided -> saves `avatarUrl` directly.
  2. Else if `presetStyle` is provided -> generates `https://api.dicebear.com/9.x/${presetStyle}/svg?seed=${encodeURIComponent((presetSeed || username || 'user-' + userId).trim())}`.
  3. Else -> resets to default DiceBear `bottts` avatar: `https://api.dicebear.com/9.x/bottts/svg?seed=${encodeURIComponent((username || 'user-' + userId).trim().toLowerCase())}&backgroundColor=b6e3f4,c0aede,d1d4f9`.

- **Request Example**:
```json
{
  "presetStyle": "lorelei",
  "presetSeed": "kenstein-pro"
}
```

- **Response Example (`200 OK`)**:
```json
{
  "message": "Avatar berhasil diperbarui",
  "avatarUrl": "https://api.dicebear.com/9.x/lorelei/svg?seed=kenstein-pro"
}
```

- **Error Cases**:
  - `400 Bad Request`: invalid URL (`avatarUrl`) or invalid `presetStyle`
  - `401 Unauthorized`: JWT guard errors

---

### 2.4 `PATCH /user/change-password`

- **Auth / Guard**: `JwtAuthGuard`
- **HTTP Status**: `200 OK`
- **Request Body (`ChangePasswordDto`)**:

| Field | Type | Required | Validation Rules |
|---|---|---|---|
| `currentPassword` | `string` | Yes | `@IsString()`, `@IsNotEmpty()` |
| `newPassword` | `string` | Yes | `@IsString()`, `@IsNotEmpty()`, `@MinLength(6)` |

- **Response Example (`200 OK`)**:
```json
{
  "message": "Kata sandi berhasil diubah"
}
```

- **Error Cases**:
  - `400 Bad Request`: `"Kata sandi baru tidak boleh sama dengan kata sandi lama"`
  - `401 Unauthorized`: `"Kata sandi saat ini salah"` (or JWT guard errors)
  - `404 Not Found`: `"Pengguna tidak ditemukan"`

---

### 2.5 `PATCH /user/change-email`

- **Auth / Guard**: `JwtAuthGuard`
- **HTTP Status**: `200 OK`
- **Request Body (`ChangeEmailDto`)**:

| Field | Type | Required | Validation Rules |
|---|---|---|---|
| `newEmail` | `string` | Yes | `@IsEmail()`, `@IsNotEmpty()` |
| `password` | `string` | Yes | `@IsString()`, `@IsNotEmpty()` |

- **Response Example (`200 OK`)**:
```json
{
  "message": "Email berhasil diperbarui",
  "user": {
    "id": 1,
    "uuid": "6f32b8e0-5c5c-4c87-9f8e-2f448e3b9b11",
    "email": "kenstein.new@example.com"
  }
}
```

- **Error Cases**:
  - `401 Unauthorized`: `"Kata sandi verifikasi salah"` (or JWT guard errors)
  - `404 Not Found`: `"Pengguna tidak ditemukan"`
  - `409 Conflict`: `"Email baru sudah digunakan pengguna lain"`

---

### 2.6 `DELETE /user/account`

- **Auth / Guard**: `JwtAuthGuard`
- **HTTP Status**: `200 OK`
- **Behavior**: Soft-deletes the authenticated user (`status = false`, `deletedAt = new Date()`).
- **Response Example (`200 OK`)**:
```json
{
  "message": "Akun berhasil dinonaktifkan"
}
```

---

### 2.7 `GET /user/public/:uuid`

- **Auth / Guard**: Public (no Bearer token required)
- **HTTP Status**: `200 OK`
- **Path Param**: `uuid: string` (User UUID — **exception** to the integer `:id` convention)
- **Response Example (`200 OK`)**:
```json
{
  "uuid": "6f32b8e0-5c5c-4c87-9f8e-2f448e3b9b11",
  "username": "kenstein",
  "role": "USER",
  "createdAt": "2026-11-21T03:00:00.000Z",
  "profile": {
    "fullName": "Ken Stein Wijaya",
    "avatarUrl": "https://api.dicebear.com/9.x/lorelei/svg?seed=kenstein-pro",
    "bio": "Pejuang UTBK SNBT 2027",
    "gradeLevel": "12 SMA",
    "schoolName": "SMAN 1 Jakarta",
    "reputationPoints": 15
  }
}
```

- **Error Cases**:
  - `404 Not Found`: `"Pengguna tidak ditemukan"`

---

### 2.8 `POST /user/:id/reputation` (Admin)

- **Auth / Guard**: `JwtAuthGuard`, `RolesGuard` (`ADMIN`)
- **HTTP Status**: **`201 Created`**
  > **Status Code Note**: Missing `@HttpCode(HttpStatus.OK)`, so NestJS returns **`201`** even though `@ApiResponse({ status: 200 })` is in Swagger.
- **Path Param**: `id: number` (`ParseIntPipe`)
- **Request Body (`AddReputationDto`)**:

| Field | Type | Required | Validation Rules | Notes |
|---|---|---|---|---|
| `points` | `number` | Yes | `@IsInt()`, `@IsNotEmpty()` | Accepts positive, zero, or negative JSON integers (no `@Type(() => Number)`) |

- **Request Example**:
```json
{
  "points": 10
}
```

- **Response Example (`201 Created`)**:
```json
{
  "message": "Poin reputasi berhasil disesuaikan (+10)",
  "currentReputationPoints": 25
}
```
  (Negative adjustment example: `"Poin reputasi berhasil disesuaikan (-5)"`.)

- **Error Cases**:
  - `403 Forbidden`: `"Akses ditolak: membutuhkan role [ADMIN]"`
  - `404 Not Found`: `"Profil pengguna tidak ditemukan"`

---

### 2.9 `GET /user` (Admin)

- **Auth / Guard**: `JwtAuthGuard`, `RolesGuard` (`ADMIN`)
- **HTTP Status**: `200 OK`
- **Query Params**: `page?: number` (default `1`), `limit?: number` (default `20`). Converted via `+page`, `+limit` without a DTO class.
- **Response Example (`200 OK`)**:
```json
{
  "total": 1,
  "page": 1,
  "limit": 20,
  "totalPages": 1,
  "data": [
    {
      "id": 1,
      "uuid": "6f32b8e0-5c5c-4c87-9f8e-2f448e3b9b11",
      "username": "kenstein",
      "email": "kenstein@example.com",
      "role": "USER",
      "status": true,
      "createdAt": "2026-11-21T03:00:00.000Z",
      "profile": { "...": "..." },
      "wallet": { "balance": "0", "lockedBalance": 0, "...": "..." }
    }
  ]
}
```

---

### 2.10 `POST /user` (Admin) — ⚠️ Validation Quirk

- **Auth / Guard**: `JwtAuthGuard`, `RolesGuard` (`ADMIN`)
- **HTTP Status**: `201 Created`
- **Critical Frontend / Admin Warning**:
  `CreateUserDto` (`src/user/dto/create-user.dto.ts`) currently only defines `@ApiProperty()` decorators and **lacks `class-validator` decorators** (`@IsString()`, `@IsEmail()`, etc.). Because the global `ValidationPipe` enables `whitelist: true` and `forbidNonWhitelisted: true`, sending `{ username, email, password, role }` fails with **`400 Bad Request`**:
  ```json
  {
    "message": [
      "property username should not exist",
      "property email should not exist",
      "property password should not exist",
      "property role should not exist"
    ],
    "error": "Bad Request",
    "statusCode": 400
  }
  ```
  Use `POST /auth/register` to provision new user accounts until `CreateUserDto` adds `class-validator` decorators.
- **Service Error (if invoked internally)**: `409 Conflict`: `"Username atau email sudah terdaftar"`.

---

### 2.11 `GET /user/:id` (Admin)

- **Auth / Guard**: `JwtAuthGuard`, `RolesGuard` (`ADMIN`)
- **HTTP Status**: `200 OK`
- **Path Param**: `id: number` (`ParseIntPipe`)
- **Quirk Note**: Returns the raw Prisma `User` record (including `passwordHash`) along with `profile` and `wallet`. Do not expose `passwordHash` in frontend UI state.
- **Error Cases**:
  - `403 Forbidden`: `"Akses ditolak: membutuhkan role [ADMIN]"`
  - `404 Not Found`: `"Pengguna dengan ID ${id} tidak ditemukan"`

---

## 3. DiceBear v9 & Avatar System Reference

The backend generates and validates avatars via `src/common/utils/avatar.util.ts`:

- **Default Registration Avatar** (`bottts` v9):
  ```
  https://api.dicebear.com/9.x/bottts/svg?seed=<lowercase-username>&backgroundColor=b6e3f4,c0aede,d1d4f9
  ```
- **Supported Preset Styles** (`PRESET_AVATAR_STYLES` for `PATCH /user/avatar`):
  - `bottts`
  - `adventurer`
  - `lorelei`
  - `thumbs`
  - `notionists`
  - `pixel-art`
  - Generated URL pattern:
    ```
    https://api.dicebear.com/9.x/${style}/svg?seed=${encodeURIComponent(seed.trim())}
    ```
- **UI Avatars Initials Fallback** (available in backend utility `generateInitialsAvatar(name)` for client fallback rendering):
  ```
  https://ui-avatars.com/api/?name=${encodeURIComponent(name.trim())}&background=random&color=fff&size=256
  ```
