import { createApp } from './app.js'
import { AuthService } from './application/services/auth.service.js'
import { env } from './env.js'
import { createAuthRouter } from './infrastructure/http/routes/auth.routes.js'
import { AuthController } from './infrastructure/http/controllers/auth.controller.js'
import { createDatabaseConnection } from './infrastructure/db/client.js'
import { DrizzleUsersStore } from './infrastructure/store/drizzle-users.store.js'

const startServer = async (): Promise<void> => {
  const { db, pool } = createDatabaseConnection(env.DATABASE_URL)

  await pool.query('select 1')

  const usersStore = new DrizzleUsersStore(db)
  const authService = new AuthService(usersStore)
  const authController = new AuthController(authService)
  const authRouter = createAuthRouter(authController)
  const app = createApp({ authRouter })

  app.listen(env.PORT, () => {
    process.stdout.write(`Backend listo en http://localhost:${env.PORT}\n`)
  })
}

void startServer().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : 'Error desconocido al iniciar backend.'
  process.stderr.write(`${message}\n`)
  process.exit(1)
})
