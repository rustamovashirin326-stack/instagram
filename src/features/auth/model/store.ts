import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { session } from '@/shared/lib/session'
import { authApi } from '../api/authApi'
import type { AuthResponse, LoginRequest, RegisterRequest, UpdateProfileRequest } from './types'

const AUTH_USER_KEY = ['auth', 'me'] as const

const saveAuth = (data: AuthResponse) => {
  session.setToken(data.token)
}

export const useLogin = () =>
  useMutation({
    mutationFn: (body: LoginRequest) => authApi.login(body),
    onSuccess: saveAuth,
  })

export const useRegister = () =>
  useMutation({
    mutationFn: (body: RegisterRequest) => authApi.register(body),
    onSuccess: saveAuth,
  })

export const useCurrentUser = () =>
  useQuery({
    queryKey: AUTH_USER_KEY,
    queryFn: authApi.me,
    enabled: session.isAuthenticated(),
  })

export const useUpdateProfile = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (body: UpdateProfileRequest) => authApi.updateProfile(body),
    onSuccess: (user) => {
      queryClient.setQueryData(AUTH_USER_KEY, user)
    },
  })
}

export const useUploadAvatar = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (file: File) => authApi.uploadAvatar(file),
    onSuccess: (user) => {
      queryClient.setQueryData(AUTH_USER_KEY, user)
    },
  })
}
