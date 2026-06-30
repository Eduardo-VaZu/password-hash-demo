import type { UserRecord } from '../../domain/models/user.model.js'

export type RegisterUserInput = {
  username: string
  password: string
}

export type LoginUserInput = {
  username: string
  password: string
}

export interface UsersStore {
  findByUsername(username: string): Promise<UserRecord | null>
  create(user: UserRecord): Promise<void>
  list(): Promise<UserRecord[]>
}
