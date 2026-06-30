import { type FormEvent, type JSX, useState } from 'react'

import { ActionButton } from './ActionButton'
import { Field } from './Field'

type RegisterFormProps = {
  isSubmitting: boolean
  onSubmit: (username: string, password: string) => Promise<void>
}

export const RegisterForm = ({ isSubmitting, onSubmit }: RegisterFormProps): JSX.Element => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const isDisabled = username.trim().length === 0 || password.length < 8 || isSubmitting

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
        helperText="Usa un nombre corto para ver el resultado del registro."
      />

      <Field
        label="Contrasena"
        name="password"
        type="password"
        placeholder="Minimo 8 caracteres"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        helperText="Argon2id generara un hash distinto aunque otra persona use la misma contrasena."
      />

      <ActionButton className="w-full" type="submit" disabled={isDisabled} isLoading={isSubmitting}>
        Registrar usuario
      </ActionButton>
    </form>
  )
}
