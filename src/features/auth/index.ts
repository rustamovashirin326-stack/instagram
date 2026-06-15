// features/auth — public API
export { authApi } from './api/authApi'
export { useLogin, useRegister } from './model/store'
export type {
  AuthResponse,
  AuthUser,
  LoginRequest,
  RegisterRequest,
} from './model/types'
