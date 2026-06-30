export type StoredUser = {
  username: string
  hash: string
  algorithm: 'argon2id'
  createdAt: string
}

export type RegisterResponse = {
  message: string
  data: {
    username: string
    algorithm: 'argon2id'
    hash: string
  }
}

export type LoginResponse = {
  success: boolean
  message: string
}
