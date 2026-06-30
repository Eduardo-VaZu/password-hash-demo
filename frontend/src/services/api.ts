import type { LoginResponse, RegisterResponse, StoredUser } from '../types/auth'

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000/api'

type RequestOptions = {
  method?: 'GET' | 'POST'
  body?: unknown
}

type UsersResponse = {
  data: StoredUser[]
}

export class ApiError extends Error {}

const request = async <ResponseData>(
  path: string,
  options: RequestOptions = {},
): Promise<ResponseData> => {
  const response = await fetch(`${API_URL}${path}`, {
    method: options.method ?? 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
    body: options.body ? JSON.stringify(options.body) : undefined,
  })

  const payload = (await response.json()) as { message?: string } & ResponseData

  if (!response.ok) {
    throw new ApiError(payload.message ?? 'No fue posible completar la solicitud.')
  }

  return payload
}

export const registerUser = (username: string, password: string): Promise<RegisterResponse> => {
  return request<RegisterResponse>('/register', {
    method: 'POST',
    body: { username, password },
  })
}

export const loginUser = (username: string, password: string): Promise<LoginResponse> => {
  return request<LoginResponse>('/login', {
    method: 'POST',
    body: { username, password },
  })
}

export const getUsers = async (): Promise<StoredUser[]> => {
  const response = await request<UsersResponse>('/users')
  return response.data
}
