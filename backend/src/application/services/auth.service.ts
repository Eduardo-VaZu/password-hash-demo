import type {
  LoginUserInput,
  RegisterUserInput,
  UsersStore,
} from '../contracts/auth.contracts.js'
import type {
  LoginResult,
  RegisterResult,
  UserRecord,
} from '../../domain/models/user.model.js'
import { normalizeUsername } from '../../domain/models/user.model.js'
import { AppError } from '../../shared/errors/app-error.js'
import { createPasswordHash, verifyPassword } from '../../services/password.service.js'

export class AuthService {
  constructor(private readonly usersStore: UsersStore) {}

  async register(input: RegisterUserInput): Promise<RegisterResult> {
    const username = normalizeUsername(input.username)
    const existingUser = await this.usersStore.findByUsername(username)

    if (existingUser) {
      throw new AppError('El usuario ya existe.', 409)
    }

    const passwordHash = await createPasswordHash(input.password)
    const userRecord: UserRecord = {
      username,
      hash: passwordHash.hash,
      algorithm: passwordHash.algorithm,
      createdAt: new Date().toISOString(),
    }

    await this.usersStore.create(userRecord)

    return {
      message: 'Usuario registrado correctamente',
      data: {
        username: userRecord.username,
        algorithm: userRecord.algorithm,
        hash: userRecord.hash,
      },
    }
  }

  async login(input: LoginUserInput): Promise<LoginResult> {
    const username = normalizeUsername(input.username)
    const userRecord = await this.usersStore.findByUsername(username)

    if (!userRecord) {
      return {
        success: false,
        message: 'Acceso denegado',
      }
    }

    const isValidPassword = await verifyPassword(input.password, userRecord.hash)

    return {
      success: isValidPassword,
      message: isValidPassword ? 'Acceso concedido' : 'Acceso denegado',
    }
  }

  async listUsers(): Promise<UserRecord[]> {
    return this.usersStore.list()
  }
}
