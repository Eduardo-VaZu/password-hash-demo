import { z } from 'zod'

export const registerSchema = z.object({
  username: z
    .string()
    .trim()
    .min(1, 'El usuario es obligatorio.')
    .max(24, 'El usuario no puede tener mas de 24 caracteres.'),
  password: z
    .string()
    .min(8, 'La contrasena debe tener al menos 8 caracteres.')
    .max(128, 'La contrasena no puede tener mas de 128 caracteres.'),
})

export const loginSchema = z.object({
  username: z.string().trim().min(1, 'El usuario es obligatorio.'),
  password: z.string().min(1, 'La contrasena es obligatoria.'),
})
