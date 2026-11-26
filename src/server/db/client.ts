import { drizzle } from 'drizzle-orm/postgres-js'
import 'dotenv/config'
import postgres from 'postgres'
import * as schema from './schema'

const sql = postgres(process.env.DATABASE_URL!)
export const db = drizzle(sql, { schema })
