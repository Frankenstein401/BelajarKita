export interface AppCorsOptions {
  origin: string[] | boolean;
  credentials: boolean;
}

export type CorsOriginCallback = (
  err: Error | null,
  origin?: boolean | string | RegExp | Array<boolean | string | RegExp>,
) => void;

export interface DynamicCorsOptions {
  origin: (
    requestOrigin: string | undefined,
    callback: CorsOriginCallback,
  ) => void;
  credentials: boolean;
}

/**
 * Mengurai daftar origin CORS yang diizinkan dari environment variable CORS_ORIGIN.
 * Jika tidak diatur atau kosong, mengembalikan `true` (refleksi origin permintaan).
 */
export function getCorsOrigins(): string[] | true {
  const raw = process.env.CORS_ORIGIN?.trim();
  if (!raw) {
    return true;
  }

  const origins = raw
    .split(',')
    .map((origin) => origin.trim())
    .filter((origin) => origin.length > 0);

  return origins.length > 0 ? origins : true;
}

/**
 * Menghasilkan konfigurasi opsi CORS bersama untuk HTTP (Express) dan WebSocket (Socket.IO).
 */
export function getCorsOptions(): AppCorsOptions {
  return {
    origin: getCorsOrigins(),
    credentials: true,
  };
}

/**
 * Menghasilkan konfigurasi opsi CORS dinamis per-request sehingga `process.env.CORS_ORIGIN`
 * dievaluasi pada waktu handshake/request (setelah ConfigModule memuat `.env`),
 * bukan pada waktu import modul.
 */
export function getDynamicCorsOptions(): DynamicCorsOptions {
  return {
    origin: (_requestOrigin, callback) => {
      callback(null, getCorsOrigins());
    },
    credentials: true,
  };
}
