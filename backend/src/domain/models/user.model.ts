export const PASSWORD_ALGORITHM = 'argon2id' as const

export type PasswordAlgorithm = typeof PASSWORD_ALGORITHM

export const normalizeUsername = (username: string): string => username.trim()

export const buildUsernameLookupKey = (username: string): string =>
  normalizeUsername(username).toLowerCase()

export type UserRecord = {
  username: string
  hash: string
  algorithm: PasswordAlgorithm
  createdAt: string
}

export type LoginResult = {
  success: boolean
  message: string
}

export type RegisterResult = {
  message: string
  data: {
    username: string
    algorithm: PasswordAlgorithm
    hash: string
  }
}
