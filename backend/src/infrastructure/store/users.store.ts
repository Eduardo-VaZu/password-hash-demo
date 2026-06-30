import type { UserRecord } from '../../domain/models/user.model.js'
import type { UsersStore } from '../../application/contracts/auth.contracts.js'

const buildLookupKey = (username: string): string => username.trim().toLowerCase()

export class MemoryUsersStore implements UsersStore {
  private readonly users = new Map<string, UserRecord>()

  async findByUsername(username: string): Promise<UserRecord | null> {
    return this.users.get(buildLookupKey(username)) ?? null
  }

  async create(user: UserRecord): Promise<void> {
    this.users.set(buildLookupKey(user.username), user)
  }

  async list(): Promise<UserRecord[]> {
    return [...this.users.values()].sort((left, right) =>
      right.createdAt.localeCompare(left.createdAt),
    )
  }
}
