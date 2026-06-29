import { api } from '@/shared/api/instance'
import type {
  AuthResponse,
  AuthUser,
  LoginRequest,
  RegisterRequest,
  UpdateProfileRequest,
} from '../model/types'

export const authApi = {
  login: (body: LoginRequest) => api.post<AuthResponse>('/auth/login', body),

  register: (body: RegisterRequest) =>
    api.post<AuthResponse>('/auth/register', body),

  me: () => api.get<AuthUser>('/auth/me'),

  updateProfile: (body: UpdateProfileRequest) =>
    api.patch<AuthUser>('/auth/me', body),

  uploadAvatar: (file: File) => {
    const form = new FormData()
    form.append('avatar', file)
    return api.post<AuthUser>('/auth/avatar', form)
  },
}
