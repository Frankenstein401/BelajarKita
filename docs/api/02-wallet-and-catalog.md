# 02 — Wallet Escrow, Coin Packages & Membership Plans

Covers **18 HTTP operations** across `WalletModule` (`@Controller('wallet')`), `CoinPackageModule` (`@Controller('coin-packages')`), and `MembershipModule` (`@Controller('memberships')`).

> **Decimal Serialization Rule**: In `CoinWallet`, `balance` is a MySQL `DECIMAL(12, 2)` Prisma `Decimal` field and **serializes in JSON as a `string`** (e.g., `"0"`, `"150"`, `"100.5"`). `lockedBalance` and `CoinTransaction.amount` are integer JSON `number` values. Parse `Number(wallet.balance)` when performing UI arithmetic.

---

## 1. Wallet & Escrow Endpoints (`@ApiTags('Wallet & Coin')`)

All `/wallet/*` routes require `JwtAuthGuard` (`Authorization: Bearer <token>`).

| Method | Path | Status | Guard | Purpose |
|---|---|---|---|---|
| `GET` | `/wallet/me` | `200` | `JwtAuthGuard` | Get (or auto-provision) user's wallet |
| `POST` | `/wallet/topup` | `201` | `JwtAuthGuard` | Credit coin balance (`TOPUP` transaction) |
| `POST` | `/wallet/lock` | **`200`** (`@HttpCode(200)`) | `JwtAuthGuard` | Move coins from `balance` -> `lockedBalance` |
| `POST` | `/wallet/unlock` | **`200`** (`@HttpCode(200)`) | `JwtAuthGuard` | Move coins from `lockedBalance` -> `balance` |
| `POST` | `/wallet/transfer-locked` | **`200`** (`@HttpCode(200)`) | `JwtAuthGuard` | Transfer locked coins to another user's `targetWalletUuid` |
| `GET` | `/wallet/transactions` | `200` | `JwtAuthGuard` | Paginated coin transaction ledger |

---

### 1.1 `GET /wallet/me`

- **Auth / Guard**: `JwtAuthGuard`
- **HTTP Status**: `200 OK`
- **Behavior**: Upserts a wallet with `balance: "0"`, `lockedBalance: 0` if one does not yet exist for the user.
- **Response Example (`200 OK`)**:
```json
{
  "id": 1,
  "uuid": "c4f1a2b3-1111-4222-8333-444455556666",
  "userId": 1,
  "balance": "150",
  "lockedBalance": 50,
  "createdAt": "2026-11-21T03:00:00.000Z",
  "updatedAt": "2026-11-21T04:10:00.000Z"
}
```

---

### 1.2 `POST /wallet/topup`

- **Auth / Guard**: `JwtAuthGuard`
- **HTTP Status**: `201 Created`
- **Request Body (`TopUpWalletDto`)**:

| Field | Type | Required | Validation Rules | Notes |
|---|---|---|---|---|
| `amount` | `number` | Yes | `@Type(() => Number)`, `@IsInt()`, `@Min(1)`, `@Max(2147483647)` | Positive INT32 integer |
| `description` | `string` | No | `@IsString()`, `@IsOptional()` | Defaults to `'Top up saldo koin'` |

- **Request Example**:
```json
{
  "amount": 100,
  "description": "Top up paket belajar"
}
```

- **Response Example (`201 Created`)**:
```json
{
  "wallet": {
    "id": 1,
    "uuid": "c4f1a2b3-1111-4222-8333-444455556666",
    "userId": 1,
    "balance": "250",
    "lockedBalance": 50,
    "createdAt": "2026-11-21T03:00:00.000Z",
    "updatedAt": "2026-11-21T04:12:00.000Z"
  },
  "transaction": {
    "id": 12,
    "uuid": "t1a2b3c4-...",
    "walletId": 1,
    "amount": 100,
    "transactionType": "TOPUP",
    "description": "Top up paket belajar",
    "createdAt": "2026-11-21T04:12:00.000Z"
  }
}
```

- **Error Cases**:
  - `400 Bad Request`: `"Jumlah koin harus lebih besar dari 0"` (or `class-validator` error if `amount < 1`)

---

### 1.3 `POST /wallet/lock`

- **Auth / Guard**: `JwtAuthGuard`
- **HTTP Status**: **`200 OK`** (`@HttpCode(HttpStatus.OK)`)
- **Behavior**: Atomically decrements `balance` and increments `lockedBalance`. Does **not** create a `CoinTransaction` row until settled or transferred.
- **Request Body (`LockCoinDto`)**: `{ "amount": number }` (`@Type(() => Number)`, `@IsInt()`, `@Min(1)`, `@Max(2147483647)`).
- **Response Example (`200 OK`)**: Returns the updated `CoinWallet` object.
- **Error Cases**:
  - `400 Bad Request`: `"Jumlah koin harus lebih besar dari 0"`
  - `400 Bad Request`: `"Jumlah koin yang dikunci melebihi batas maksimum"`
  - `400 Bad Request`: `"Saldo koin tidak mencukupi untuk dikunci"`

---

### 1.4 `POST /wallet/unlock`

- **Auth / Guard**: `JwtAuthGuard`
- **HTTP Status**: **`200 OK`** (`@HttpCode(HttpStatus.OK)`)
- **Behavior**: Atomically decrements `lockedBalance` and returns coins to `balance`. Does **not** create a `CoinTransaction` row.
- **Request Body (`UnlockCoinDto`)**: `{ "amount": number }` (`@Type(() => Number)`, `@IsInt()`, `@Min(1)`, `@Max(2147483647)`).
- **Response Example (`200 OK`)**: Returns the updated `CoinWallet` object.
- **Error Cases**:
  - `400 Bad Request`: `"Jumlah koin harus lebih besar dari 0"`
  - `400 Bad Request`: `"Saldo terkunci tidak mencukupi untuk dibuka"`

---

### 1.5 `POST /wallet/transfer-locked`

- **Auth / Guard**: `JwtAuthGuard`
- **HTTP Status**: **`200 OK`** (`@HttpCode(HttpStatus.OK)`)
- **Behavior**: Transfers `amount` from the caller's `lockedBalance` to the target user's available `balance` identified by **`targetWalletUuid`** (UUID string, not integer ID). Creates two `CoinTransaction` rows: `DEDUCTION` on source wallet and `TOPUP` on target wallet.
- **Request Body (`TransferLockedCoinDto`)**:

| Field | Type | Required | Validation Rules | Notes |
|---|---|---|---|---|
| `targetWalletUuid` | `string` | Yes | `@IsString()`, `@IsNotEmpty()` | Target `CoinWallet.uuid` |
| `amount` | `number` | Yes | `@Type(() => Number)`, `@IsInt()`, `@Min(1)`, `@Max(2147483647)` | Positive INT32 integer |
| `description` | `string` | No | `@IsString()`, `@IsOptional()` | Custom ledger note |

- **Request Example**:
```json
{
  "targetWalletUuid": "d9e8f7a6-2222-4333-8444-555566667777",
  "amount": 50,
  "description": "Hadiah bounty diskusi #1"
}
```

- **Response Example (`200 OK`)**:
```json
{
  "sourceWallet": {
    "id": 1,
    "uuid": "c4f1a2b3-1111-4222-8333-444455556666",
    "userId": 1,
    "balance": "200",
    "lockedBalance": 0,
    "createdAt": "2026-11-21T03:00:00.000Z",
    "updatedAt": "2026-11-21T04:15:00.000Z"
  },
  "targetWallet": {
    "id": 2,
    "uuid": "d9e8f7a6-2222-4333-8444-555566667777",
    "userId": 2,
    "balance": "50",
    "lockedBalance": 0,
    "createdAt": "2026-11-21T03:10:00.000Z",
    "updatedAt": "2026-11-21T04:15:00.000Z"
  },
  "transaction": {
    "id": 14,
    "uuid": "t3c4d5e6-...",
    "walletId": 2,
    "amount": 50,
    "transactionType": "TOPUP",
    "description": "Hadiah bounty diskusi #1",
    "createdAt": "2026-11-21T04:15:00.000Z"
  }
}
```

- **Error Cases**:
  - `400 Bad Request`: `"Jumlah koin harus lebih besar dari 0"`
  - `400 Bad Request`: `"Dompet tujuan tidak valid atau tidak ditemukan"`
  - `400 Bad Request`: `"Tidak dapat mentransfer ke dompet sendiri"`
  - `400 Bad Request`: `"Saldo terkunci tidak mencukupi"`

---

### 1.6 `GET /wallet/transactions`

- **Auth / Guard**: `JwtAuthGuard`
- **HTTP Status**: `200 OK`
- **Query Params (`QueryTransactionDto`)**:

| Param | Type | Default | Validation Rules |
|---|---|---|---|
| `page` | `number` | `1` | `@Type(() => Number)`, `@IsInt()`, `@Min(1)`, `@IsOptional()` |
| `limit` | `number` | `10` | `@Type(() => Number)`, `@IsInt()`, `@Min(1)`, `@IsOptional()` |
| `type` | `CoinTransactionType` | — | `@IsEnum(CoinTransactionType)`, `@IsOptional()` (`TOPUP \| REWARD \| TRYOUT_FEE \| PURCHASE \| DEDUCTION \| REFUND`) |

- **Response Example (`200 OK`)**:
  > Note: Uses `{ items, total, page, limit }` (no `totalPages` field). Ordered by `createdAt DESC`.
```json
{
  "items": [
    {
      "id": 14,
      "uuid": "t3c4d5e6-...",
      "walletId": 2,
      "amount": 50,
      "transactionType": "TOPUP",
      "description": "Hadiah bounty diskusi #1",
      "createdAt": "2026-11-21T04:15:00.000Z"
    }
  ],
  "total": 1,
  "page": 1,
  "limit": 10
}
```

---

## 2. Coin Package Endpoints (`@ApiTags('Coin Package')`)

| Method | Path | Status | Guard / Role | Response Shape |
|---|---|---|---|---|
| `GET` | `/coin-packages` | `200` | Public | Raw `CoinPackage[]` array (sorted `priceIdr ASC`) |
| `GET` | `/coin-packages/admin` | `200` | `JwtAuthGuard`, `RolesGuard(ADMIN)` | `{ items, total, page, limit }` |
| `GET` | `/coin-packages/:id` | `200` | Public | `CoinPackage` |
| `POST` | `/coin-packages` | `201` | `JwtAuthGuard`, `RolesGuard(ADMIN)` | `CoinPackage` |
| `PATCH` | `/coin-packages/:id` | `200` | `JwtAuthGuard`, `RolesGuard(ADMIN)` | `CoinPackage` |
| `DELETE` | `/coin-packages/:id` | `200` | `JwtAuthGuard`, `RolesGuard(ADMIN)` | Soft-deleted `CoinPackage` |

### DTOs (`CoinPackageModule`)

- **`QueryCoinPackageDto`**:
  - `search?: string` (`@IsString()`, `@IsOptional()`)
  - `isActive?: boolean` (`@Transform` `'true'`/`'false'` -> boolean, `@IsBoolean()`, `@IsOptional()`) — used by `/coin-packages/admin`; public `GET /coin-packages` always forces `isActive: true` and ignores `page`, `limit`, and `isActive`.
  - `page?: number = 1`, `limit?: number = 10` (`@Type(() => Number)`, `@IsInt()`, `@Min(1)`) — used by `/coin-packages/admin`.
- **`CreateCoinPackageDto`**:
  - `packageName`: `@IsString()`, `@IsNotEmpty()`, `@MaxLength(100)`
  - `coinAmount`: `@Type(() => Number)`, `@IsInt()`, `@Min(1)`
  - `priceIdr`: `@Type(() => Number)`, `@IsInt()`, `@Min(0)`
  - `isActive?`: `@IsBoolean()`, `@IsOptional()` (default `true`)
- **`UpdateCoinPackageDto`**: All 4 fields optional with the same validation rules.

### Example (`GET /coin-packages` vs `POST /coin-packages`)

- **Public `GET /coin-packages` Response (`200 OK`)** (unwrapped array!):
```json
[
  {
    "id": 1,
    "uuid": "cp-uuid-1",
    "packageName": "Paket Hemat 100 Koin",
    "coinAmount": 100,
    "priceIdr": 15000,
    "isActive": true,
    "createdAt": "2026-11-21T03:00:00.000Z",
    "updatedAt": "2026-11-21T03:00:00.000Z",
    "deletedAt": null
  }
]
```

- **Error Cases**:
  - `403 Forbidden`: `"Akses ditolak: membutuhkan role [ADMIN]"` (on admin endpoints)
  - `404 Not Found`: `` `Paket koin dengan ID ${id} tidak ditemukan` `` (on `GET/PATCH/DELETE /coin-packages/:id`)

---

## 3. Membership Plan Endpoints (`@ApiTags('Membership Plan')`)

| Method | Path | Status | Guard / Role | Response Shape |
|---|---|---|---|---|
| `GET` | `/memberships` | `200` | Public | Raw `MembershipPlan[]` array (sorted `priceIdr ASC`) |
| `GET` | `/memberships/admin` | `200` | `JwtAuthGuard`, `RolesGuard(ADMIN)` | `{ items, total, page, limit }` |
| `GET` | `/memberships/:id` | `200` | Public | `MembershipPlan` |
| `POST` | `/memberships` | `201` | `JwtAuthGuard`, `RolesGuard(ADMIN)` | `MembershipPlan` |
| `PATCH` | `/memberships/:id` | `200` | `JwtAuthGuard`, `RolesGuard(ADMIN)` | `MembershipPlan` |
| `DELETE` | `/memberships/:id` | `200` | `JwtAuthGuard`, `RolesGuard(ADMIN)` | Soft-deleted `MembershipPlan` |

### DTOs (`MembershipModule`)

- **`QueryMembershipPlanDto`**:
  - `search?: string` (`@IsString()`, `@IsOptional()`)
  - `planType?: MembershipPlanType` (`@IsEnum(['INDIVIDUAL', 'GROUP'])`, `@IsOptional()`)
  - `isActive?: boolean` (`@Transform` `'true'`/`'false'`, `@IsBoolean()`, `@IsOptional()`) — used by `/memberships/admin`
  - `page?: number = 1`, `limit?: number = 10` — used by `/memberships/admin`
- **`CreateMembershipPlanDto`**:
  - `planName`: `@IsString()`, `@IsNotEmpty()`, `@MaxLength(100)` (required)
  - `planType?`: `@IsEnum(['INDIVIDUAL', 'GROUP'])`, `@IsOptional()` (default `'INDIVIDUAL'`)
  - `maxMembers?`: `@Type(() => Number)`, `@IsInt()`, `@Min(1)`, `@IsOptional()` (default `1`)
  - `durationDays?`: `@Type(() => Number)`, `@IsInt()`, `@Min(1)`, `@IsOptional()` (default `30`)
  - `priceIdr`: `@Type(() => Number)`, `@IsInt()`, `@Min(0)` (required)
  - `bonusCoinPerMember?`: `@Type(() => Number)`, `@IsInt()`, `@Min(0)`, `@IsOptional()` (default `0`)
  - `isActive?`: `@IsBoolean()`, `@IsOptional()` (default `true`)
- **`UpdateMembershipPlanDto`**: All 7 fields optional with the same validation rules.

### Example (`POST /memberships`)

- **Request**:
```json
{
  "planName": "BelajarKita Pro Group 3 Bulan",
  "planType": "GROUP",
  "maxMembers": 5,
  "durationDays": 90,
  "priceIdr": 199000,
  "bonusCoinPerMember": 50,
  "isActive": true
}
```

- **Response (`201 Created`)**:
```json
{
  "id": 1,
  "uuid": "mp-uuid-1",
  "planName": "BelajarKita Pro Group 3 Bulan",
  "planType": "GROUP",
  "maxMembers": 5,
  "durationDays": 90,
  "priceIdr": 199000,
  "bonusCoinPerMember": 50,
  "isActive": true,
  "createdAt": "2026-11-21T03:00:00.000Z",
  "updatedAt": "2026-11-21T03:00:00.000Z",
  "deletedAt": null
}
```

- **Error Cases**:
  - `403 Forbidden`: `"Akses ditolak: membutuhkan role [ADMIN]"` (on admin endpoints)
  - `404 Not Found`: `` `Paket membership dengan ID ${id} tidak ditemukan` `` (on `GET/PATCH/DELETE /memberships/:id`)
