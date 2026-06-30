import { describe, expect, it } from 'vitest'

import { createPasswordHash, verifyPassword } from '../src/services/password.service.js'

describe('password.service', () => {
  it('creates verifiable argon2id hash', async () => {
    const passwordHash = await createPasswordHash('MiClave123')

    expect(passwordHash.algorithm).toBe('argon2id')
    await expect(verifyPassword('MiClave123', passwordHash.hash)).resolves.toBe(true)
    await expect(verifyPassword('ClaveIncorrecta', passwordHash.hash)).resolves.toBe(false)
  })

  it('returns false for malformed hashes', async () => {
    await expect(verifyPassword('MiClave123', 'hash-invalido')).resolves.toBe(false)
  })
})
