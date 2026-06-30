import { type JSX, useEffect, useState } from 'react'

import { ActionButton } from './components/ActionButton'
import { HashExplanation } from './components/HashExplanation'
import { LoginForm } from './components/LoginForm'
import { Panel } from './components/Panel'
import { RegisterForm } from './components/RegisterForm'
import { StatusBanner } from './components/StatusBanner'
import { UsersTable } from './components/UsersTable'
import { ApiError, getUsers, loginUser, registerUser } from './services/api'
import type { StoredUser } from './types/auth'

type Mode = 'register' | 'login'

type FeedbackState = {
  tone: 'success' | 'error'
  message: string
}

export default function App(): JSX.Element {
  const [mode, setMode] = useState<Mode>('register')
  const [users, setUsers] = useState<StoredUser[]>([])
  const [isUsersLoading, setIsUsersLoading] = useState(true)
  const [usersError, setUsersError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [feedback, setFeedback] = useState<FeedbackState | null>(null)
  const [latestHash, setLatestHash] = useState<string | null>(null)

  const loadUsers = async (): Promise<void> => {
    setIsUsersLoading(true)
    setUsersError(null)

    try {
      const response = await getUsers()
      setUsers(response)
    } catch (error) {
      const message = error instanceof ApiError ? error.message : 'No fue posible cargar usuarios.'
      setUsersError(message)
    } finally {
      setIsUsersLoading(false)
    }
  }

  useEffect(() => {
    void loadUsers()
  }, [])

  const handleRegister = async (username: string, password: string): Promise<void> => {
    setIsSubmitting(true)
    setFeedback(null)

    try {
      const response = await registerUser(username, password)
      setLatestHash(response.data.hash)
      setFeedback({
        tone: 'success',
        message:
          'Usuario registrado. Sistema guardo hash Argon2id y descarto contrasena original.',
      })
      await loadUsers()
    } catch (error) {
      setFeedback({
        tone: 'error',
        message: error instanceof ApiError ? error.message : 'No fue posible registrar usuario.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleLogin = async (username: string, password: string): Promise<void> => {
    setIsSubmitting(true)
    setFeedback(null)

    try {
      const response = await loginUser(username, password)
      setFeedback({
        tone: response.success ? 'success' : 'error',
        message: response.message,
      })
    } catch (error) {
      setFeedback({
        tone: 'error',
        message: error instanceof ApiError ? error.message : 'No fue posible verificar acceso.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-10 px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
      <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch">
        <Panel className="relative overflow-hidden bg-white/75">
          <div className="absolute right-4 top-4 hidden h-24 w-24 rounded-full bg-clay/15 blur-2xl sm:block" />
          <div className="relative space-y-6">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-ink/45">
              Funciones hash para contrasenas
            </p>
            <div className="space-y-4">
              <h1 className="max-w-2xl font-display text-4xl leading-tight text-ink sm:text-5xl">
                Demo clara para ver como una contrasena se vuelve hash y nunca viaja a la base de
                datos en texto plano.
              </h1>
              <p className="max-w-xl text-base leading-7 text-ink/65">
                Registra usuario, inspecciona hash almacenado y prueba login correcto o fallido.
                Todo enfocado en Argon2id, salt y verificacion segura.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-[1.75rem] border border-ink/10 bg-sand/80 p-4">
                <p className="text-sm font-semibold text-ember">Huella fija</p>
                <p className="mt-2 text-sm leading-6 text-ink/70">
                  Mismo flujo, salida totalmente distinta si cambia un caracter.
                </p>
              </div>
              <div className="rounded-[1.75rem] border border-ink/10 bg-sand/80 p-4">
                <p className="text-sm font-semibold text-ember">Salt unico</p>
                <p className="mt-2 text-sm leading-6 text-ink/70">
                  Dos contrasenas iguales no deben terminar en hash repetido.
                </p>
              </div>
              <div className="rounded-[1.75rem] border border-ink/10 bg-sand/80 p-4">
                <p className="text-sm font-semibold text-ember">Verificacion oficial</p>
                <p className="mt-2 text-sm leading-6 text-ink/70">
                  Login compara contra hash con funcion del algoritmo, no manualmente.
                </p>
              </div>
            </div>

            {latestHash ? (
              <div className="rounded-[1.75rem] border border-moss/20 bg-moss/10 p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ink/55">
                  Ultimo hash generado
                </p>
                <p className="mt-3 break-all font-mono text-xs leading-6 text-ink">{latestHash}</p>
              </div>
            ) : (
              <StatusBanner tone="info">
                Primer paso: registra un usuario para ver hash real de Argon2id con salt incluido.
              </StatusBanner>
            )}
          </div>
        </Panel>

        <Panel className="flex flex-col justify-between">
          <div className="space-y-6">
            <div className="flex flex-wrap gap-3">
              <ActionButton
                type="button"
                variant="secondary"
                className={mode === 'register' ? 'border-ember/25 bg-ember/10' : ''}
                onClick={() => {
                  setMode('register')
                  setFeedback(null)
                }}
              >
                Registro
              </ActionButton>
              <ActionButton
                type="button"
                variant="secondary"
                className={mode === 'login' ? 'border-ember/25 bg-ember/10' : ''}
                onClick={() => {
                  setMode('login')
                  setFeedback(null)
                }}
              >
                Login
              </ActionButton>
            </div>

            <div className="space-y-3">
              <h2 className="font-display text-3xl text-ink">
                {mode === 'register' ? 'Registrar y guardar solo hash' : 'Comprobar acceso con hash'}
              </h2>
              <p className="text-sm leading-6 text-ink/65">
                {mode === 'register'
                  ? 'Vista de registro educativo. Solo aqui aparece el hash generado.'
                  : 'Vista de verificacion. Si contrasena no coincide, acceso se deniega.'}
              </p>
            </div>

            {feedback ? <StatusBanner tone={feedback.tone}>{feedback.message}</StatusBanner> : null}

            {mode === 'register' ? (
              <RegisterForm isSubmitting={isSubmitting} onSubmit={handleRegister} />
            ) : (
              <LoginForm isSubmitting={isSubmitting} onSubmit={handleLogin} />
            )}
          </div>
        </Panel>
      </section>

      <Panel className="space-y-8">
        <HashExplanation />
      </Panel>

      <section className="space-y-5">
        <div className="space-y-3">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-ink/45">
            Vista educativa del backend
          </p>
          <h2 className="font-display text-3xl text-ink sm:text-4xl">Usuarios y hashes guardados</h2>
          <p className="max-w-2xl text-base leading-7 text-ink/65">
            Tabla muestra exactamente lo que backend conserva: usuario, hash, algoritmo y fecha de
            creacion. Ninguna contrasena original aparece aqui.
          </p>
        </div>

        <UsersTable users={users} isLoading={isUsersLoading} errorMessage={usersError} />
      </section>
    </main>
  )
}
