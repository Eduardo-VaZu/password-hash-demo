import cors from 'cors'
import express, { type Router } from 'express'

import { env } from './env.js'
import { errorHandler } from './shared/http/error-handler.js'

type AppDependencies = {
  authRouter: Router
}

export const createApp = ({ authRouter }: AppDependencies): express.Express => {
  const app = express()

  app.use(
    cors({
      origin: env.FRONTEND_ORIGIN,
    }),
  )
  app.use(express.json())

  app.get('/health', (_request, response) => {
    response.status(200).json({ status: 'ok' })
  })

  app.use('/api', authRouter)
  app.use(errorHandler)

  return app
}
