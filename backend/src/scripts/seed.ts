import { buildUsernameLookupKey } from '../domain/models/user.model.js'
import { env } from '../env.js'
import { createDatabaseConnection } from '../infrastructure/db/client.js'
import { usersTable } from '../infrastructure/db/schema.js'
import { createPasswordHash } from '../services/password.service.js'

const demoUsers = [
  {
    username: 'eduardo',
    password: 'MiClave123',
  },
  {
    username: 'demo-admin',
    password: 'ClaveSegura123',
  },
] as const

const seedDatabase = async (): Promise<void> => {
  const { db, pool } = createDatabaseConnection(env.DATABASE_URL)

  try {
    for (const demoUser of demoUsers) {
      const passwordHash = await createPasswordHash(demoUser.password)

      await db
        .insert(usersTable)
        .values({
          username: demoUser.username,
          usernameNormalized: buildUsernameLookupKey(demoUser.username),
          hash: passwordHash.hash,
          algorithm: passwordHash.algorithm,
        })
        .onConflictDoUpdate({
          target: usersTable.usernameNormalized,
          set: {
            username: demoUser.username,
            hash: passwordHash.hash,
            algorithm: passwordHash.algorithm,
          },
        })
    }

    process.stdout.write(`Seed completado: ${demoUsers.length} usuarios demo listos.\n`)
  } finally {
    await pool.end()
  }
}

void seedDatabase().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : 'Error desconocido al sembrar datos.'
  process.stderr.write(`${message}\n`)
  process.exit(1)
})
