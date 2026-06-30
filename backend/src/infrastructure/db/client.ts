import { drizzle, type NodePgDatabase } from 'drizzle-orm/node-postgres'
import { Pool } from 'pg'

import * as schema from './schema.js'

export type DatabaseClient = NodePgDatabase<typeof schema>

export type DatabaseConnection = {
  db: DatabaseClient
  pool: Pool
}

export const createDatabaseConnection = (connectionString: string): DatabaseConnection => {
  const pool = new Pool({
    connectionString,
  })

  const db = drizzle(pool, {
    schema,
  })

  return {
    db,
    pool,
  }
}
