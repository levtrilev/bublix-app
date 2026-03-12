//c:\21\react\nextjs-dashboard\auth.config.ts c:\21\react\nextjs-dashboard\auth.ts// @ts-expect-error - pg работает только в Node.js runtime
import { Pool } from 'pg';

// Отключаем Edge Runtime для работы с pg (требуется Node.js Runtime)
export const runtime = 'nodejs';

const pool_localhost = new Pool({
  // host: process.env.DB_HOST,
  host: process.env.DB_HOST_127,
  // host: process.env.DB_HOST_MYSITE,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  port: 5432, // порт PostgreSQL по умолчанию
  max: 100, // максимальное количество клиентов в пуле (увеличено для высоких нагрузок)
  idleTimeoutMillis: 30000, // время ожидания перед закрытием неактивного соединения (уменьшено с 300000)
  connectionTimeoutMillis: 5000, // таймаут подключения (5 секунд)
});

const pool_neon = new Pool({
  host: process.env.NEON_PGHOST,
  // host: process.env.POSTGRES_URL,
  user: process.env.NEON_POSTGRES_USER,
  password: process.env.NEON_POSTGRES_PASSWORD,
  database: process.env.NEON_POSTGRES_DATABASE,
  port: 5432, // порт PostgreSQL по умолчанию
  max: 100, // максимальное количество клиентов в пуле (увеличено для высоких нагрузок)
  idleTimeoutMillis: 30000, // время ожидания перед закрытием неактивного соединения (уменьшено с 300000)
  ssl: { rejectUnauthorized: true },
  connectionTimeoutMillis: 5000, // таймаут подключения (5 секунд)
});

// const pool = pool_neon;
const pool = pool_localhost;

export default pool;