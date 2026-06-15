// features/auth/model/store.ts
// Login / Register uchun React Query mutation hooklari.
// Muvaffaqiyatli javobda token localStorage ga saqlanadi (session orqali).

import { useMutation } from '@tanstack/react-query'
import { session } from '@/shared/lib/session'
import { authApi } from '../api/authApi'
import type { AuthResponse, LoginRequest, RegisterRequest } from './types'

// Token bilan kelgan javobni saqlash
const saveAuth = (data: AuthResponse) => {
  session.setToken(data.token)
}

// useLogin — tizimga kirish
export const useLogin = () =>
  useMutation({
    mutationFn: (body: LoginRequest) => authApi.login(body),
    onSuccess: saveAuth,
  })

// useRegister — ro'yxatdan o'tish
export const useRegister = () =>
  useMutation({
    mutationFn: (body: RegisterRequest) => authApi.register(body),
    onSuccess: saveAuth,
  })
