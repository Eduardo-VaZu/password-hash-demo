import type { UsersStore } from '../../src/application/contracts/auth.contracts.js'
import {
  buildUsernameLookupKey,
  type UserRecord,
} from '../../src/domain/models/user.model.js'

export class InMemoryUsersStore implements UsersStore {
  private readonly users = new Map<string, UserRecord>()

  async findByUsername(username: string): Promise<UserRecord | null> {
    return this.users.get(buildUsernameLookupKey(username)) ?? null
  }

  async create(user: UserRecord): Promise<void> {
    this.users.set(buildUsernameLookupKey(user.username), user)
  }

  async list(): Promise<UserRecord[]> {
    return [...this.users.values()]
  }
}
