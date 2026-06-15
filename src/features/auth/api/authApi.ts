// features/auth/api/authApi.ts
// Auth endpointlari — global `api` instance orqali

import { api } from '@/shared/api/instance'
import type {
  AuthResponse,
  AuthUser,
  LoginRequest,
  RegisterRequest,
} from '../model/types'

export const authApi = {
  // POST /auth/login — email yoki username bilan kirish
  login: (body: LoginRequest) => api.post<AuthResponse>('/auth/login', body),

  // POST /auth/register — yangi akkaunt yaratish
  register: (body: RegisterRequest) =>
    api.post<AuthResponse>('/auth/register', body),

  // GET /auth/me — joriy foydalanuvchi (token kerak)
  me: () => api.get<AuthUser>('/auth/me'),
}
