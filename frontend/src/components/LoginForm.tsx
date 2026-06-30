import { type FormEvent, type JSX, useState } from 'react'

import { ActionButton } from './ActionButton'
import { Field } from './Field'

type LoginFormProps = {
  isSubmitting: boolean
  onSubmit: (username: string, password: string) => Promise<void>
}

export const LoginForm = ({ isSubmitting, onSubmit }: LoginFormProps): JSX.Element => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const isDisabled = username.trim().length === 0 || password.length === 0 || isSubmitting

  const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault()
    await onSubmit(username, password)
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      <Field
        label="Nombre de usuario"
        name="username"
        placeholder="eduardo"
        value={username}
        onChange={(event) => setUsername(event.target.value)}
        helperText="Debe coincidir con usuario registrado arriba."
      />

      <Field
        label="Contrasena"
        name="password"
        type="password"
        placeholder="Escribe la contrasena"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        helperText="El sistema no recupera la contrasena original: solo verifica el hash."
      />

      <ActionButton className="w-full" type="submit" disabled={isDisabled} isLoading={isSubmitting}>
        Verificar acceso
      </ActionButton>
    </form>
  )
}
