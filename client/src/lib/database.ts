// src/lib/database.ts
import { Pool } from 'pg'

const dbConfig = {
  host: 'aws-1-us-east-2.pooler.supabase.com',
  port: 6543,
  user: 'postgres.bgupcpjylsdaxiahxznb',
  password: '1OZ6uxnU5oZiXG9K',
  database: 'postgres',
  ssl: {
    rejectUnauthorized: false
  },
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000,
}

export const pool = new Pool(dbConfig)

// تابع برای اجرای کوئری
export async function query(text: string, params?: any[]) {
  const client = await pool.connect()
  try {
    const result = await client.query(text, params)
    return result
  } finally {
    client.release()
  }
}

// بررسی اتصال
export async function checkConnection() {
  try {
    const result = await query('SELECT NOW()')
    console.log('Database connection successful')
    return { success: true, message: 'اتصال موفق' }
  } catch (error) {
    console.error('Database connection failed:', error)
    return { success: false, message: `خطا در اتصال: ${error}` }
  }
}

// src/lib/database.ts
// این فایل فقط برای محیط server باید استفاده شود
// برای محیط client از API routes استفاده می‌کنیم

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

// تابع برای فراخوانی API از سمت client
export async function apiCall<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`/api${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`خطا: ${response.status}`);
  }

  const result: ApiResponse<T> = await response.json();
  
  if (!result.success) {
    throw new Error(result.error || 'خطای ناشناخته');
  }

  return result.data as T;
}