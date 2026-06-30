import { Router } from 'express'

import type { AuthController } from '../controllers/auth.controller.js'

export const createAuthRouter = (authController: AuthController): Router => {
  const authRouter = Router()

  authRouter.post('/register', authController.register)
  authRouter.post('/login', authController.login)
  authRouter.get('/users', authController.listUsers)

  return authRouter
}
