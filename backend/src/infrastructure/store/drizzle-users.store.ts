import { desc, eq } from 'drizzle-orm'

import type { UsersStore } from '../../application/contracts/auth.contracts.js'
import {
  buildUsernameLookupKey,
  type PasswordAlgorithm,
  type UserRecord,
} from '../../domain/models/user.model.js'
import type { DatabaseClient } from '../db/client.js'
import { usersTable } from '../db/schema.js'

const mapUserRecord = (userRow: typeof usersTable.$inferSelect): UserRecord => {
  return {
    username: userRow.username,
    hash: userRow.hash,
    algorithm: userRow.algorithm as PasswordAlgorithm,
    createdAt: userRow.createdAt.toISOString(),
  }
}

export class DrizzleUsersStore implements UsersStore {
  constructor(private readonly db: DatabaseClient) {}

  async findByUsername(username: string): Promise<UserRecord | null> {
    const [userRow] = await this.db
      .select()
      .from(usersTable)
      .where(eq(usersTable.usernameNormalized, buildUsernameLookupKey(username)))
      .limit(1)

    return userRow ? mapUserRecord(userRow) : null
  }

  async create(user: UserRecord): Promise<void> {
    await this.db.insert(usersTable).values({
      username: user.username,
      usernameNormalized: buildUsernameLookupKey(user.username),
      hash: user.hash,
      algorithm: user.algorithm,
      createdAt: new Date(user.createdAt),
    })
  }

  async list(): Promise<UserRecord[]> {
    const userRows = await this.db.select().from(usersTable).orderBy(desc(usersTable.createdAt))

    return userRows.map(mapUserRecord)
  }
}
