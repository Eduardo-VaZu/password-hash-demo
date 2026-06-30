import { pgTable, serial, text, timestamp, uniqueIndex, varchar } from 'drizzle-orm/pg-core'

export const usersTable = pgTable(
  'users',
  {
    id: serial('id').primaryKey(),
    username: varchar('username', { length: 24 }).notNull(),
    usernameNormalized: varchar('username_normalized', { length: 24 }).notNull(),
    hash: text('hash').notNull(),
    algorithm: varchar('algorithm', { length: 20 }).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'date' }).notNull().defaultNow(),
  },
  (table) => [uniqueIndex('users_username_normalized_unique_idx').on(table.usernameNormalized)],
)
