// src/lib/database-server.ts
// این فایل فقط در محیط server استفاده شود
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
  connectionTimeoutMillis: 2000,
}

export const pool = new Pool(dbConfig)

export async function query(text: string, params?: any[]) {
  const client = await pool.connect()
  try {
    const result = await client.query(text, params)
    return result
  } finally {
    client.release()
  }
}