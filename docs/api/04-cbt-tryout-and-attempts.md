# 04 — CBT Tryouts, Questions, Exam Runner, Scoring & Leaderboard

Covers **27 HTTP operations** across `TryoutModule` (`@Controller('tryouts')`, 19 routes) and `AttemptModule` (`@Controller('attempts')`, 8 routes).

> **OpenAPI Schema Note**: `UpdateProgramDto`, `UpdatePackageDto`, and `UpdateSubtestDto` use `PartialType(...)` from `@nestjs/mapped-types` instead of `@nestjs/swagger`. Runtime `ValidationPipe` validates all optional fields properly, while `docs/openapi.json` emits `{ "type": "object", "properties": {} }` for those three PATCH schemas. Refer to `docs/FRONTEND_TYPES.ts` and the field tables below for exact properties.

---

## 1. Tryout Catalog & Authoring (`@ApiTags('Tryout & CBT')`)

### Route Table

| Method | Path | Status | Guard / Role | Notes |
|---|---|---|---|---|
| `GET` | `/tryouts/programs` | `200` | Public | Query `page=1`, `limit=20` (raw strings, fallback `1`/`20`) |
| `POST` | `/tryouts/programs` | `201` | `JwtAuthGuard`, `RolesGuard(ADMIN)` | Create learning program |
| `PATCH` | `/tryouts/programs/:id` | `200` | `JwtAuthGuard`, `RolesGuard(ADMIN)` | Update program |
| `GET` | `/tryouts/packages` | `200` | Public | `QueryPackageDto` (`isActive` defaults `true`, `limit` clamped `1..100`) |
| `GET` | `/tryouts/packages/:id` | `200` | Public | Package + `program` + ordered `subtests` |
| `POST` | `/tryouts/packages` | `201` | `JwtAuthGuard`, `RolesGuard(ADMIN)` | Create package |
| `PATCH` | `/tryouts/packages/:id` | `200` | `JwtAuthGuard`, `RolesGuard(ADMIN)` | Update package |
| `DELETE` | `/tryouts/packages/:id` | `200` | `JwtAuthGuard`, `RolesGuard(ADMIN)` | Soft delete (`{ message }`) |
| `POST` | `/tryouts/packages/:packageId/start` | `201` | `JwtAuthGuard` | Alias for `POST /attempts/start` (no body needed) |
| `GET` | `/tryouts/packages/:id/leaderboard` | `200` | Public | `totalScore DESC, durationMs ASC`; returns `data` & `rankings` |
| `POST` | `/tryouts/packages/:packageId/subtests` | `201` | `JwtAuthGuard`, `RolesGuard(ADMIN)` | Create subtest |
| `GET` | `/tryouts/packages/:packageId/subtests` | `200` | Public | Subtests ordered `orderIndex ASC` |
| `PATCH` | `/tryouts/subtests/:id` | `200` | `JwtAuthGuard`, `RolesGuard(ADMIN)` | Update subtest |
| `DELETE` | `/tryouts/subtests/:id` | `200` | `JwtAuthGuard`, `RolesGuard(ADMIN)` | Soft delete subtest |
| `POST` | `/tryouts/subtests/:subtestId/questions` | `201` | `JwtAuthGuard`, `RolesGuard(ADMIN)` | Create question + nested `options` |
| `GET` | `/tryouts/subtests/:subtestId/questions` | `200` | Public | **Sanitized**: strips `explanationText` & `options[].isCorrect` |
| `PATCH` | `/tryouts/questions/:id` | `200` | `JwtAuthGuard`, `RolesGuard(ADMIN)` | Update question |
| `DELETE` | `/tryouts/questions/:id` | `200` | `JwtAuthGuard`, `RolesGuard(ADMIN)` | Soft delete question |
| `PATCH` | `/tryouts/options/:id` | `200` | `JwtAuthGuard`, `RolesGuard(ADMIN)` | Update single option |

---

### 1.1 Question Types & Option Validation Rules (`CreateQuestionDto`)

`QuestionType` supports `'MULTIPLE_CHOICE' | 'COMPLEX_MULTIPLE_CHOICE' | 'ESSAY'`.

- **`options`**: `@IsArray()`, `@ArrayMinSize(1)`, `@ValidateNested({ each: true })` — **every** question requires at least 1 option item (`CreateOptionItemDto`: `{ optionLabel, optionText, imageUrl?, isCorrect? }`), including `ESSAY`.
- **Service-level `isCorrect` counts**:
  - `MULTIPLE_CHOICE`: must have **exactly 1** option with `isCorrect: true` (`400` otherwise).
  - `COMPLEX_MULTIPLE_CHOICE`: must have **at least 1** option with `isCorrect: true` (`400` otherwise).
  - `ESSAY`: only requires `options.length >= 1`.
- **`difficultyWeight`**: `@IsNumber()`, `@Min(0)`, defaults to `1.0`. Used directly in weighted scoring when answers are submitted.

**`POST /tryouts/subtests/:subtestId/questions` Request Example**:
```json
{
  "questionText": "Jika semua siswa belajar, maka semua siswa lulus. Budi adalah siswa. Kesimpulannya?",
  "questionType": "MULTIPLE_CHOICE",
  "explanationText": "Menggunakan silogisme kategorik, Budi pasti belajar dan lulus.",
  "difficultyWeight": 2.5,
  "orderIndex": 1,
  "options": [
    { "optionLabel": "A", "optionText": "Budi lulus", "isCorrect": true },
    { "optionLabel": "B", "optionText": "Budi tidak belajar", "isCorrect": false },
    { "optionLabel": "C", "optionText": "Tidak dapat disimpulkan", "isCorrect": false }
  ]
}
```

**Public `GET /tryouts/subtests/:subtestId/questions` Sanitized Response (`200 OK`)**:
```json
[
  {
    "id": 10,
    "uuid": "q10-uuid",
    "subtestId": 3,
    "questionText": "Jika semua siswa belajar, maka semua siswa lulus. Budi adalah siswa. Kesimpulannya?",
    "imageUrl": null,
    "questionType": "MULTIPLE_CHOICE",
    "difficultyWeight": 2.5,
    "orderIndex": 1,
    "createdAt": "2026-11-21T03:20:00.000Z",
    "updatedAt": "2026-11-21T03:20:00.000Z",
    "deletedAt": null,
    "options": [
      { "id": 31, "uuid": "o31-uuid", "questionId": 10, "optionLabel": "A", "optionText": "Budi lulus", "imageUrl": null, "createdAt": "...", "updatedAt": "...", "deletedAt": null },
      { "id": 32, "uuid": "o32-uuid", "questionId": 10, "optionLabel": "B", "optionText": "Budi tidak belajar", "imageUrl": null, "createdAt": "...", "updatedAt": "...", "deletedAt": null },
      { "id": 33, "uuid": "o33-uuid", "questionId": 10, "optionLabel": "C", "optionText": "Tidak dapat disimpulkan", "imageUrl": null, "createdAt": "...", "updatedAt": "...", "deletedAt": null }
    ]
  }
]
```

---

### 1.2 Leaderboard (`GET /tryouts/packages/:id/leaderboard`)

- **Includes**: Attempts with `status IN ['SUBMITTED', 'EVALUATED']` and `user.deletedAt === null`.
- **Ranking Order**: `totalScore DESC`, tie-broken by `durationMs ASC` (`finishedAt - startedAt` in milliseconds).
- **Query Params (`QueryLeaderboardDto`)**: `page` (default `1`), `limit` (default `10`, clamped `1..100`).
- **Response Example (`200 OK`)** (returns both `data` and `rankings` aliases):
```json
{
  "data": [
    {
      "rank": 1,
      "attemptId": 42,
      "userId": 5,
      "username": "budi",
      "totalScore": 85.5,
      "totalCorrect": 20,
      "totalWrong": 5,
      "durationSeconds": 1800,
      "durationMs": 1800000,
      "startedAt": "2026-11-21T03:00:00.000Z",
      "finishedAt": "2026-11-21T03:30:00.000Z"
    }
  ],
  "rankings": [ "...same array..." ],
  "total": 1,
  "page": 1,
  "limit": 10,
  "totalPages": 1
}
```

### 1.3 Tryout Module Error Cases

- `400 Bad Request`: `"Slug program tidak valid"`
- `400 Bad Request`: `"Waktu berakhir (endTime) tidak boleh lebih awal dari startTime"`
- `400 Bad Request`: `"Soal harus memiliki minimal satu pilihan jawaban"`
- `400 Bad Request`: `"Soal MULTIPLE_CHOICE harus memiliki tepat satu pilihan jawaban yang benar"`
- `400 Bad Request`: `"Soal COMPLEX_MULTIPLE_CHOICE harus memiliki minimal satu pilihan jawaban yang benar"`
- `404 Not Found`: `` `Program belajar dengan ID ${id} tidak ditemukan` ``
- `404 Not Found`: `` `Paket tryout dengan ID ${id} tidak ditemukan` ``
- `404 Not Found`: `` `Subtes tryout dengan ID ${id} tidak ditemukan` ``
- `404 Not Found`: `` `Soal tryout dengan ID ${id} tidak ditemukan` ``
- `404 Not Found`: `` `Opsi jawaban dengan ID ${id} tidak ditemukan` ``
- `409 Conflict`: `"Slug program sudah digunakan"`
- `409 Conflict`: `"Nama atau slug program sudah digunakan"`

---

## 2. CBT Attempts & Exam Runner (`@ApiTags('Tryout Attempts')`)

All `/attempts/*` routes require `JwtAuthGuard` (`Authorization: Bearer <token>`).

| Method | Path | Status | Purpose |
|---|---|---|---|
| `POST` | `/attempts/start` | `201` | Start or resume existing `ONGOING` attempt (`{ packageId }`) |
| `GET` | `/attempts/my-attempts` | `200` | List caller's attempts (static route precedes `:id`) |
| `GET` | `/attempts/:id` | `200` | Attempt detail (sanitized + `remainingSeconds` while `ONGOING`) |
| `GET` | `/attempts/:id/exam` | `200` | Dedicated CBT exam runner payload (always sanitized) |
| `POST` | `/attempts/:id/answers` | **`200`** (`@HttpCode(200)`) | Autosave / toggle `isDoubtful` / clear with `selectedOptionId: null` |
| `GET` | `/attempts/:id/answers` | `200` | List saved answers for attempt |
| `POST` | `/attempts/:id/submit` | **`200`** (`@HttpCode(200)`) | Finalize attempt & calculate weighted score |
| `GET` | `/attempts/:id/review` | `200` | Full review with `isCorrect` & `explanationText` (post-submit only) |

---

### 2.1 Dual Start (`POST /attempts/start` & `POST /tryouts/packages/:packageId/start`)

- **Idempotency**: If the user already has an `ONGOING` attempt for `packageId`, returns that existing `UserTryoutAttempt` rather than creating a duplicate.
- **Request (`POST /attempts/start`)**: `{ "packageId": 2 }` (`StartAttemptDto`: `@IsInt()`, `@IsPositive()`).
- **Response (`201 Created`)**:
```json
{
  "id": 1,
  "uuid": "att-uuid-1",
  "userId": 5,
  "packageId": 2,
  "status": "ONGOING",
  "totalScore": 0,
  "totalCorrect": 0,
  "totalWrong": 0,
  "startedAt": "2026-11-21T04:00:00.000Z",
  "finishedAt": null,
  "createdAt": "2026-11-21T04:00:00.000Z",
  "updatedAt": "2026-11-21T04:00:00.000Z"
}
```

---

### 2.2 Exam Runner (`GET /attempts/:id/exam` & `GET /attempts/:id`)

- **`GET /attempts/:id/exam`** always strips `explanationText` and `options[].isCorrect`. Computes `remainingSeconds = Math.max(0, Math.floor((startedAt + totalDurationMinutes * 60_000 - Date.now()) / 1000))` while `ONGOING` (or `0` otherwise), and includes both `tryoutPackage` and top-level `subtests` for convenience.
- **`GET /attempts/:id`** strips `explanationText` / `isCorrect` and includes `remainingSeconds` **when `status === 'ONGOING'`**. After submission, `remainingSeconds` is omitted and full question metadata is returned.

```json
{
  "id": 1,
  "uuid": "att-uuid-1",
  "userId": 5,
  "packageId": 2,
  "status": "ONGOING",
  "startedAt": "2026-11-21T04:00:00.000Z",
  "remainingSeconds": 7195,
  "tryoutPackage": {
    "id": 2,
    "title": "TO UTBK Nasional #1",
    "totalDurationMinutes": 120,
    "subtests": [ "...sanitized subtests with questions & options..." ]
  },
  "subtests": [ "...same sanitized subtests array..." ]
}
```

---

### 2.3 Autosave, Doubtful Flag & Clearing (`POST /attempts/:id/answers`)

- **HTTP Status**: **`200 OK`** (`@HttpCode(HttpStatus.OK)`)
- **Request Body (`SaveAnswerDto`)**:

| Field | Type | Required | Validation Rules | Notes |
|---|---|---|---|---|
| `questionId` | `number` | Yes | `@IsInt()`, `@IsPositive()` | Question inside the attempt's package |
| `selectedOptionId` | `number \| null` | No | `@IsOptional()`, `@IsInt()`, `@IsPositive()` | Pass `null` to clear a previously selected option |
| `isDoubtful` | `boolean` | No | `@IsOptional()`, `@IsBoolean()` | "Ragu-ragu" flag (defaults to `false`) |

- **Request Examples**:
  - Select option + mark doubtful:
    ```json
    { "questionId": 10, "selectedOptionId": 31, "isDoubtful": true }
    ```
  - Clear selected option while keeping doubtful flag:
    ```json
    { "questionId": 10, "selectedOptionId": null, "isDoubtful": true }
    ```

- **Response Example (`200 OK`)**:
```json
{
  "id": 100,
  "uuid": "ans-uuid-100",
  "attemptId": 1,
  "questionId": 10,
  "selectedOptionId": 31,
  "isDoubtful": true,
  "isCorrect": true,
  "answeredAt": "2026-11-21T04:05:00.000Z",
  "createdAt": "2026-11-21T04:05:00.000Z",
  "updatedAt": "2026-11-21T04:05:00.000Z"
}
```

---

### 2.4 Submit & Weighted Scoring (`POST /attempts/:id/submit`)

- **HTTP Status**: **`200 OK`** (`@HttpCode(HttpStatus.OK)`)
- **Body**: None
- **Scoring Formula**:
  - Evaluates all saved `UserTryoutAnswer` rows for the attempt inside a single `$transaction` (`status === 'ONGOING'` conditional update):
  - For each saved answer:
    - If `ans.isCorrect === true`: `totalCorrect += 1`, `totalScore += Number(ans.question.difficultyWeight ?? 1.0)`.
    - Else: `totalWrong += 1`.
  - Rounds score to 3 decimal places: `totalScore = Math.round(totalScore * 1000) / 1000`.
  - Sets `status = 'EVALUATED'`, `finishedAt = new Date()`.
  - *(Note: Questions with no saved `UserTryoutAnswer` row are not counted in `totalWrong`.)*

- **Response Example (`200 OK`)**:
```json
{
  "id": 1,
  "uuid": "att-uuid-1",
  "userId": 5,
  "packageId": 2,
  "status": "EVALUATED",
  "totalScore": 2.5,
  "totalCorrect": 1,
  "totalWrong": 0,
  "startedAt": "2026-11-21T04:00:00.000Z",
  "finishedAt": "2026-11-21T04:15:00.000Z",
  "createdAt": "2026-11-21T04:00:00.000Z",
  "updatedAt": "2026-11-21T04:15:00.000Z"
}
```

---

### 2.5 Post-Exam Review (`GET /attempts/:id/review`)

- **Guard**: Rejects `status === 'ONGOING'` with `403 Forbidden`.
- **Response (`200 OK`)**: Returns `UserTryoutAttempt` with `tryoutPackage` and `answers[]`, where each answer includes `selectedOption` and full `question` (`explanationText` + `options[]` with `isCorrect`).

---

### 2.6 Attempt Module Error Cases

- `400 Bad Request`: `"Paket tryout tidak aktif"`
- `400 Bad Request`: `"Paket tryout belum dimulai (not started)"`
- `400 Bad Request`: `"Paket tryout telah berakhir (expired)"`
- `400 Bad Request`: `"Sesi tryout sedang disiapkan, mohon tunggu"`
- `400 Bad Request`: `"Attempt sudah disubmit dan jawaban tidak dapat diubah"`
- `400 Bad Request`: `"Waktu habis (time limit exceeded)"`
- `400 Bad Request`: `"Opsi tidak sesuai dengan soal"`
- `400 Bad Request`: `"Soal tidak termasuk dalam paket tryout ini"`
- `400 Bad Request`: `"Attempt sedang disubmit, mohon tunggu"`
- `400 Bad Request`: `"Attempt sudah disubmit atau dievaluasi"`
- `403 Forbidden`: `"Anda tidak memiliki akses ke attempt ini"`
- `403 Forbidden`: `"Anda tidak memiliki akses ke ujian ini"`
- `403 Forbidden`: `"Anda tidak memiliki akses untuk mensubmit attempt ini"`
- `403 Forbidden`: `"Anda tidak memiliki akses ke review attempt ini"`
- `403 Forbidden`: `"Attempt masih berlangsung; review dan kunci jawaban belum dapat diakses"`
- `404 Not Found`: `` `Paket tryout dengan ID ${packageId} tidak ditemukan` ``
- `404 Not Found`: `` `Attempt dengan ID ${attemptId} tidak ditemukan` ``
- `404 Not Found`: `"Soal atau opsi jawaban tidak ditemukan"`
- `404 Not Found`: `` `Soal dengan ID ${dto.questionId} tidak ditemukan` ``
