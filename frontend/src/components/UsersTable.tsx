import type { JSX } from 'react'

import type { StoredUser } from '../types/auth'

import { StatusBanner } from './StatusBanner'

type UsersTableProps = {
  users: StoredUser[]
  isLoading: boolean
  errorMessage: string | null
}

const SkeletonRow = (): JSX.Element => {
  return <div className="h-20 animate-pulse rounded-[1.5rem] bg-ink/5" />
}

export const UsersTable = ({
  users,
  isLoading,
  errorMessage,
}: UsersTableProps): JSX.Element => {
  if (isLoading) {
    return (
      <div className="space-y-3">
        <SkeletonRow />
        <SkeletonRow />
      </div>
    )
  }

  if (errorMessage) {
    return <StatusBanner tone="error">{errorMessage}</StatusBanner>
  }

  if (users.length === 0) {
    return (
      <div className="rounded-[1.75rem] border border-dashed border-ink/15 bg-white/60 p-8 text-center">
        <p className="font-display text-2xl text-ink">Aun no hay usuarios registrados</p>
        <p className="mt-3 text-sm leading-6 text-ink/65">
          Registra un usuario y aqui veras hash, algoritmo y fecha, nunca la contrasena original.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {users.map((user) => (
        <article
          key={`${user.username}-${user.createdAt}`}
          className="rounded-[1.75rem] border border-ink/10 bg-white/70 p-5 shadow-panel"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-lg font-semibold text-ink">{user.username}</p>
              <p className="text-sm text-ink/55">Algoritmo: {user.algorithm}</p>
            </div>
            <p className="text-sm text-ink/45">
              {new Date(user.createdAt).toLocaleString('es-PE', {
                dateStyle: 'medium',
                timeStyle: 'short',
              })}
            </p>
          </div>

          <div className="mt-4 rounded-2xl bg-ink px-4 py-3 font-mono text-xs leading-6 text-sand break-all">
            {user.hash}
          </div>
        </article>
      ))}
    </div>
  )
}
