import type { Request, Response } from 'express'

import type { AuthService } from '../../../application/services/auth.service.js'
import { loginSchema, registerSchema } from '../../../schemas/auth.schemas.js'
import { AppError } from '../../../shared/errors/app-error.js'

export class AuthController {
  constructor(private readonly authService: AuthService) {}

  register = async (request: Request, response: Response): Promise<void> => {
    const result = registerSchema.safeParse(request.body)

    if (!result.success) {
      throw new AppError(result.error.issues[0]?.message ?? 'Datos invalidos.', 400)
    }

    const registerResult = await this.authService.register(result.data)
    response.status(201).json(registerResult)
  }

  login = async (request: Request, response: Response): Promise<void> => {
    const result = loginSchema.safeParse(request.body)

    if (!result.success) {
      throw new AppError(result.error.issues[0]?.message ?? 'Datos invalidos.', 400)
    }

    const loginResult = await this.authService.login(result.data)
    response.status(loginResult.success ? 200 : 401).json(loginResult)
  }

  listUsers = async (_request: Request, response: Response): Promise<void> => {
    const users = await this.authService.listUsers()
    response.status(200).json({ data: users })
  }
}
