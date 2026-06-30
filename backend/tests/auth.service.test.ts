import { beforeEach, describe, expect, it, vi } from 'vitest'

import { AuthService } from '../src/application/services/auth.service.js'
import * as passwordService from '../src/services/password.service.js'
import { InMemoryUsersStore } from './helpers/in-memory-users.store.js'

describe('AuthService', () => {
  let usersStore: InMemoryUsersStore
  let authService: AuthService

  beforeEach(() => {
    usersStore = new InMemoryUsersStore()
    authService = new AuthService(usersStore)
    vi.restoreAllMocks()
  })

  it('register trims username and persists generated hash', async () => {
    vi.spyOn(passwordService, 'createPasswordHash').mockResolvedValue({
      algorithm: 'argon2id',
      hash: 'hashed-password',
    })

    const result = await authService.register({
      username: '  eduardo  ',
      password: 'MiClave123',
    })

    expect(result).toEqual({
      message: 'Usuario registrado correctamente',
      data: {
        username: 'eduardo',
        algorithm: 'argon2id',
        hash: 'hashed-password',
      },
    })

    await expect(usersStore.findByUsername('eduardo')).resolves.toMatchObject({
      username: 'eduardo',
      hash: 'hashed-password',
      algorithm: 'argon2id',
    })
  })

  it('register rejects duplicate usernames', async () => {
    await usersStore.create({
      username: 'eduardo',
      hash: 'existing-hash',
      algorithm: 'argon2id',
      createdAt: new Date().toISOString(),
    })

    await expect(
      authService.register({
        username: 'eduardo',
        password: 'MiClave123',
      }),
    ).rejects.toMatchObject({
      message: 'El usuario ya existe.',
      statusCode: 409,
    })
  })

  it('login returns success when password matches stored hash', async () => {
    vi.spyOn(passwordService, 'verifyPassword').mockResolvedValue(true)
    await usersStore.create({
      username: 'eduardo',
      hash: 'stored-hash',
      algorithm: 'argon2id',
      createdAt: new Date().toISOString(),
    })

    const result = await authService.login({
      username: '  eduardo ',
      password: 'MiClave123',
    })

    expect(result).toEqual({
      success: true,
      message: 'Acceso concedido',
    })
  })

  it('login denies access when user does not exist', async () => {
    const result = await authService.login({
      username: 'inexistente',
      password: 'MiClave123',
    })

    expect(result).toEqual({
      success: false,
      message: 'Acceso denegado',
    })
  })

  it('login denies access when password does not match', async () => {
    vi.spyOn(passwordService, 'verifyPassword').mockResolvedValue(false)
    await usersStore.create({
      username: 'eduardo',
      hash: 'stored-hash',
      algorithm: 'argon2id',
      createdAt: new Date().toISOString(),
    })

    const result = await authService.login({
      username: 'eduardo',
      password: 'ClaveIncorrecta',
    })

    expect(result).toEqual({
      success: false,
      message: 'Acceso denegado',
    })
  })

  it('listUsers returns stored records', async () => {
    await usersStore.create({
      username: 'eduardo',
      hash: 'stored-hash',
      algorithm: 'argon2id',
      createdAt: '2026-06-30T00:00:00.000Z',
    })

    await expect(authService.listUsers()).resolves.toEqual([
      {
        username: 'eduardo',
        hash: 'stored-hash',
        algorithm: 'argon2id',
        createdAt: '2026-06-30T00:00:00.000Z',
      },
    ])
  })
})
