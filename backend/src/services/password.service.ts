import argon2 from 'argon2'

import { PASSWORD_ALGORITHM, type PasswordAlgorithm } from '../domain/models/user.model.js'

const hashOptions = {
  type: argon2.argon2id,
  memoryCost: 19_456,
  timeCost: 2,
  parallelism: 1,
} as const

export type PasswordHashResult = {
  algorithm: PasswordAlgorithm
  hash: string
}

export const createPasswordHash = async (password: string): Promise<PasswordHashResult> => {
  // Argon2id stores a unique salt inside the encoded hash string, so plain passwords never persist.
  const hash = await argon2.hash(password, hashOptions)

  return {
    algorithm: PASSWORD_ALGORITHM,
    hash,
  }
}

export const verifyPassword = async (
  password: string,
  storedHash: string,
): Promise<boolean> => {
  try {
    return await argon2.verify(storedHash, password)
  } catch {
    return false
  }
}
