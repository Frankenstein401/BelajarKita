# 03 — LMS Courses, Modules, Lessons, 5 Content Blocks & Progress

Covers **24 HTTP operations** across `CourseModule` (`@Controller('courses')`, 11 routes) and `LessonModule` (`@Controller()`, 13 routes).

> **Important Language Split**:
> - `CourseModule` throws **Indonesian** error messages.
> - `LessonModule` (`LessonService`, `CreateLessonDto`, `CreateBlockDto`, `TrackProgressDto`) throws **English** error messages. Both are quoted verbatim below.

---

## 1. Courses & Modules (`@ApiTags('Courses')`)

### Route Table

| Method | Path | Status | Guard / Role | Notes |
|---|---|---|---|---|
| `GET` | `/courses` | `200` | Public | Returns `{ data, items, total, page, limit }` |
| `GET` | `/courses/id/:id` | `200` | Public | Static `/courses/id/:id` precedes `/:slug` |
| `GET` | `/courses/:slug` | `200` | Public | Lookup by `slug` (includes `modules` & `lessons`) |
| `POST` | `/courses` | `201` | `JwtAuthGuard`, `RolesGuard(ADMIN)` | Auto-slugifies `title` if `slug` omitted |
| `PATCH` | `/courses/:id` | `200` | `JwtAuthGuard`, `RolesGuard(ADMIN)` | Partial update |
| `DELETE` | `/courses/:id` | `200` | `JwtAuthGuard`, `RolesGuard(ADMIN)` | Soft delete (`deletedAt`) |
| `POST` | `/courses/:courseId/modules` | `201` | `JwtAuthGuard`, `RolesGuard(ADMIN)` | Create module under course |
| `GET` | `/courses/:courseId/modules` | `200` | Public | Returns `CourseModule[]` ordered `orderIndex ASC` |
| `POST` | `/courses/:courseId/modules/reorder` | **`200`** (`@HttpCode(200)`) | `JwtAuthGuard`, `RolesGuard(ADMIN)` | Reorders modules monotonically (`0, 1, 2...`) |
| `PATCH` | `/courses/:courseId/modules/:moduleId` | `200` | `JwtAuthGuard`, `RolesGuard(ADMIN)` | Update module |
| `DELETE` | `/courses/:courseId/modules/:moduleId` | `200` | `JwtAuthGuard`, `RolesGuard(ADMIN)` | Soft delete module |

---

### 1.1 Course DTOs & Examples

- **`QueryCourseDto`**: `search?`, `category?`, `level?`, `isFree?` (`'true'`/`'false'` transformed), `page? = 1`, `limit? = 10`.
- **`CreateCourseDto`**:
  - `title`: `@IsString()`, `@IsNotEmpty()`, `@MaxLength(255)`
  - `slug?`: `@IsString()`, `@IsOptional()`, `@MaxLength(255)`, `@Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, { message: 'Slug harus berformat kebab-case valid (hanya huruf kecil, angka, dan tanda hubung)' })`
  - `description`: `@IsString()`, `@IsNotEmpty()`
  - `category`: `@IsString()`, `@IsNotEmpty()`, `@MaxLength(100)`
  - `level`: `@IsString()`, `@IsNotEmpty()`, `@MaxLength(50)`
  - `isFree?`: `@IsBoolean()`, `@IsOptional()` (default `true`)
  - `thumbnailUrl?`: `@IsString()`, `@IsOptional()`
- **`UpdateCourseDto`**: All fields optional; `slug` uses `@Matches(..., { message: 'Slug harus berformat kebab-case valid' })`.

**`GET /courses` Response Example (`200 OK`)** (exposes both `data` and `items` aliases):
```json
{
  "data": [
    {
      "id": 1,
      "uuid": "c1-uuid",
      "title": "Penalaran Umum UTBK",
      "slug": "penalaran-umum-utbk",
      "description": "Materi dasar logika dan silogisme UTBK.",
      "category": "UTBK",
      "thumbnailUrl": null,
      "level": "Beginner",
      "isFree": true,
      "createdAt": "2026-11-21T03:00:00.000Z",
      "updatedAt": "2026-11-21T03:00:00.000Z",
      "deletedAt": null
    }
  ],
  "items": [ "...same array..." ],
  "total": 1,
  "page": 1,
  "limit": 10
}
```

**`GET /courses/id/:id` & `GET /courses/:slug` Response Example (`200 OK`)**:
Includes nested `modules` (`deletedAt: null`, `orderIndex ASC`) -> `lessons` (`deletedAt: null`, `orderIndex ASC`). Note that lesson `blocks` are **not** included here — fetch `GET /lessons/:id` for content blocks.
```json
{
  "id": 1,
  "uuid": "c1-uuid",
  "title": "Penalaran Umum UTBK",
  "slug": "penalaran-umum-utbk",
  "description": "Materi dasar logika dan silogisme UTBK.",
  "category": "UTBK",
  "thumbnailUrl": null,
  "level": "Beginner",
  "isFree": true,
  "createdAt": "2026-11-21T03:00:00.000Z",
  "updatedAt": "2026-11-21T03:00:00.000Z",
  "deletedAt": null,
  "modules": [
    {
      "id": 10,
      "uuid": "m10-uuid",
      "courseId": 1,
      "title": "Modul 1: Logika Proposisi",
      "orderIndex": 0,
      "createdAt": "2026-11-21T03:05:00.000Z",
      "updatedAt": "2026-11-21T03:05:00.000Z",
      "deletedAt": null,
      "lessons": [
        {
          "id": 101,
          "uuid": "l101-uuid",
          "moduleId": 10,
          "title": "Pengenalan Silogisme",
          "slug": "pengenalan-silogisme",
          "estimatedReadMinutes": 8,
          "orderIndex": 0,
          "isPreviewFree": true,
          "createdAt": "2026-11-21T03:10:00.000Z",
          "updatedAt": "2026-11-21T03:10:00.000Z",
          "deletedAt": null
        }
      ]
    }
  ]
}
```

### 1.2 Module DTOs & Reorder

- **`CreateModuleDto`**: `title` (`@IsString()`, `@IsNotEmpty()`, `@MaxLength(255)`), `orderIndex?` (`@Type(() => Number)`, `@IsInt()`, `@Min(0)` — defaults to active module count).
- **`UpdateModuleDto`**: `title?`, `orderIndex?`.
- **`ReorderModulesDto`** (`POST /courses/:courseId/modules/reorder` -> **`200 OK`**):
  ```json
  { "orderedIds": [12, 10, 11] }
  ```
  Response: `{ "success": true }`.

### 1.3 Course & Module Error Cases (Indonesian)

- `400 Bad Request`: `"Slug harus berformat kebab-case valid (hanya huruf kecil, angka, dan tanda hubung)"` (`CreateCourseDto`)
- `400 Bad Request`: `"Slug harus berformat kebab-case valid"` (`UpdateCourseDto`)
- `400 Bad Request`: `"orderedIds tidak boleh kosong"`
- `400 Bad Request`: `"orderedIds tidak boleh mengandung ID duplikat"`
- `400 Bad Request`: `"Terdapat modul yang tidak valid atau bukan milik kursus ini"`
- `404 Not Found`: `` `Kursus dengan ID ${id} tidak ditemukan` ``
- `404 Not Found`: `` `Kursus dengan slug "${slug}" tidak ditemukan` ``
- `404 Not Found`: `` `Modul dengan ID ${moduleId} tidak ditemukan pada kursus ini` ``
- `409 Conflict`: `"Slug kursus sudah digunakan"`
- `409 Conflict`: `"Gagal membuat kursus dengan slug unik"`

---

## 2. Lessons, 5 Content Block Types & Progress (`@ApiTags('Lesson & Learning')`)

### Route Table

| Method | Path | Status | Guard / Role | Purpose |
|---|---|---|---|---|
| `POST` | `/modules/:moduleId/lessons` | `201` | `JwtAuthGuard`, `RolesGuard(ADMIN)` | Create lesson in module |
| `GET` | `/lessons/:id` | `200` | Public | Get lesson detail + ordered `blocks` |
| `PATCH` | `/lessons/:id` | `200` | `JwtAuthGuard`, `RolesGuard(ADMIN)` | Update lesson |
| `DELETE` | `/lessons/:id` | `200` | `JwtAuthGuard`, `RolesGuard(ADMIN)` | Soft delete lesson |
| `POST` | `/lessons/:lessonId/blocks` | `201` | `JwtAuthGuard`, `RolesGuard(ADMIN)` | Append content block |
| `POST` | `/lessons/:lessonId/blocks/reorder` | **`200`** (`@HttpCode(200)`) | `JwtAuthGuard`, `RolesGuard(ADMIN)` | Reorder blocks (`orderedIds`) |
| `PATCH` | `/lessons/:lessonId/blocks/:blockId` | `200` | `JwtAuthGuard`, `RolesGuard(ADMIN)` | Update block content/caption/order |
| `DELETE` | `/lessons/:lessonId/blocks/:blockId` | `200` | `JwtAuthGuard`, `RolesGuard(ADMIN)` | Hard delete block (`{ success: true }`) |
| `POST` | `/lessons/:lessonId/progress` | **`200`** (`@HttpCode(200)`) | `JwtAuthGuard` | Upsert `lastWatchedSecond` |
| `PATCH` | `/lessons/:lessonId/progress` | **`200`** (`@HttpCode(200)`) | `JwtAuthGuard` | Upsert `lastWatchedSecond` (alias) |
| `POST` | `/lessons/:lessonId/complete` | **`200`** (`@HttpCode(200)`) | `JwtAuthGuard` | Mark lesson completed (`isCompleted: true`) |
| `GET` | `/courses/:courseId/progress` | `200` | `JwtAuthGuard` | Aggregated course completion % (`[0, 100]`) |
| `GET` | `/courses/:courseId/my-progress` | `200` | `JwtAuthGuard` | List of user's `UserLessonProgress` rows for course |

---

### 2.1 Lesson DTOs & `GET /lessons/:id`

- **`CreateLessonDto`**:
  - `title`: `@IsString()`, `@IsNotEmpty({ message: 'Title is required' })`
  - `slug?`: `@IsOptional()`, `@IsString()` (auto-slugified via `slugify(title)` if omitted)
  - `estimatedReadMinutes?`: `@IsOptional()`, `@Type(() => Number)`, `@IsInt()`, `@Min(0)` (default `0`)
  - `orderIndex?`: `@IsOptional()`, `@Type(() => Number)`, `@IsInt()`, `@Min(0)` (default active lesson count in module)
  - `isPreviewFree?`: `@IsOptional()`, `@IsBoolean()` (default `true`)
- **`UpdateLessonDto`**: All 5 fields optional.

**`GET /lessons/:id` Response Example (`200 OK`)**:
```json
{
  "id": 101,
  "uuid": "l101-uuid",
  "moduleId": 10,
  "title": "Pengenalan Silogisme",
  "slug": "pengenalan-silogisme",
  "estimatedReadMinutes": 8,
  "orderIndex": 0,
  "isPreviewFree": true,
  "createdAt": "2026-11-21T03:10:00.000Z",
  "updatedAt": "2026-11-21T03:10:00.000Z",
  "deletedAt": null,
  "blocks": [
    {
      "id": 1,
      "uuid": "b1-uuid",
      "lessonId": 101,
      "blockType": "TEXT",
      "textContent": "## Premis Mayor & Minor\nSilogisme terdiri atas dua premis dan satu kesimpulan.",
      "mediaUrl": null,
      "caption": null,
      "orderIndex": 0,
      "createdAt": "2026-11-21T03:11:00.000Z",
      "updatedAt": "2026-11-21T03:11:00.000Z"
    },
    {
      "id": 2,
      "uuid": "b2-uuid",
      "lessonId": 101,
      "blockType": "VIDEO",
      "textContent": null,
      "mediaUrl": "https://cdn.belajarkita.id/videos/silogisme-01.mp4",
      "caption": "Penjelasan Visual Modus Ponens",
      "orderIndex": 1,
      "createdAt": "2026-11-21T03:12:00.000Z",
      "updatedAt": "2026-11-21T03:12:00.000Z"
    }
  ]
}
```

---

### 2.2 Polymorphic 5 Content Block Types (`CreateBlockDto` & `UpdateBlockDto`)

`LessonBlockType` supports 5 variants validated via `@ValidateIf` in `CreateBlockDto` and trimmed non-empty checks in `LessonService`:

| `blockType` | Required Field | Optional Fields | Recommended `caption` Convention |
|---|---|---|---|
| `TEXT` | `textContent` (non-blank) | `caption`, `orderIndex` | Optional section subtitle |
| `IMAGE` | `mediaUrl` (non-blank) | `textContent`, `caption`, `orderIndex` | Image alt text / caption |
| `VIDEO` | `mediaUrl` (non-blank) | `textContent`, `caption`, `orderIndex` | Video title / duration label |
| `CODE` | `textContent` (non-blank) | `caption`, `orderIndex` | Language identifier (e.g., `"typescript"`, `"python"`) |
| `CALLOUT` | `textContent` (non-blank) | `caption`, `orderIndex` | Callout variant (e.g., `"INFO"`, `"WARNING"`, `"TIP"`) |

- **`UpdateBlockDto`**: `textContent?`, `mediaUrl?`, `caption?`, `orderIndex?` (`blockType` cannot be changed after creation).
- **`ReorderBlocksDto`** (`POST /lessons/:lessonId/blocks/reorder` -> **`200 OK`**): `{ "orderedIds": [2, 1] }` -> `{ "success": true }`.

---

### 2.3 Progress Tracking & Course Completion `%`

- **`POST /lessons/:lessonId/progress`** & **`PATCH /lessons/:lessonId/progress`** (**`200 OK`**):
  - Request Body (`TrackProgressDto`): `{ "lastWatchedSecond": 145 }` (`@Type(() => Number)`, `@IsInt({ message: 'lastWatchedSecond must be an integer' })`, `@Min(0, { message: 'lastWatchedSecond must be non-negative' })`).
  - Upserts `UserLessonProgress`. On initial creation, sets `isCompleted: false`. Does **not** overwrite `isCompleted: true` if already completed.
  - Response:
    ```json
    {
      "id": 50,
      "uuid": "p50-uuid",
      "userId": 1,
      "lessonId": 101,
      "isCompleted": false,
      "lastWatchedSecond": 145,
      "completedAt": null,
      "createdAt": "2026-11-21T04:00:00.000Z",
      "updatedAt": "2026-11-21T04:02:00.000Z"
    }
    ```

- **`POST /lessons/:lessonId/complete`** (**`200 OK`**):
  - No request body. Idempotently sets `isCompleted: true` and `completedAt: <now>`.

- **`GET /courses/:courseId/progress`** (`200 OK`):
  - Computes `percentage = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0`, clamped strictly to **`[0, 100]`**. `isCompleted` is `totalLessons > 0 && completedLessons >= totalLessons`.
  - Response Example:
    ```json
    {
      "courseId": 1,
      "totalLessons": 10,
      "completedLessons": 4,
      "percentage": 40,
      "isCompleted": false
    }
    ```

- **`GET /courses/:courseId/my-progress`** (`200 OK`):
  - Returns `UserLessonProgress[]` for all non-deleted lessons in non-deleted modules of `courseId`.

---

### 2.4 Lesson Module Error Cases (Exact English Messages)

- `400 Bad Request` (`CreateLessonDto`): `"Title is required"`
- `400 Bad Request` (`CreateBlockDto`): `"Invalid blockType enum"`
- `400 Bad Request` (`CreateBlockDto`): `"textContent is required for TEXT, CODE, and CALLOUT blocks"`
- `400 Bad Request` (`CreateBlockDto`): `"mediaUrl is required for IMAGE and VIDEO blocks"`
- `400 Bad Request` (`TrackProgressDto`): `"lastWatchedSecond must be an integer"`
- `400 Bad Request` (`TrackProgressDto`): `"lastWatchedSecond must be non-negative"`
- `400 Bad Request` (`LessonService`): `` `textContent is required for ${dto.blockType} block` `` (e.g. `"textContent is required for TEXT block"`)
- `400 Bad Request` (`LessonService`): `` `mediaUrl is required for ${dto.blockType} block` `` (e.g. `"mediaUrl is required for IMAGE block"`)
- `400 Bad Request` (`LessonService`): `"orderedIds cannot be empty"`
- `400 Bad Request` (`LessonService`): `"orderedIds cannot contain duplicate IDs"`
- `400 Bad Request` (`LessonService`): `` `Block with ID ${id} does not belong to lesson ${lessonId}` ``
- `404 Not Found` (`LessonService`): `` `Course module with ID ${moduleId} not found` ``
- `404 Not Found` (`LessonService`): `` `Lesson with ID ${id} not found` ``
- `404 Not Found` (`LessonService`): `` `Block with ID ${blockId} not found under lesson ${lessonId}` ``
- `404 Not Found` (`LessonService`): `` `Course with ID ${courseId} not found` ``
