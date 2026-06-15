// features/auth/model/types.ts
// Auth bilan bog'liq tiplar — Swagger spec asosida

// Login: email yoki username + parol
export interface LoginRequest {
  identifier: string
  password: string
}

// Ro'yxatdan o'tish uchun majburiy maydonlar
export interface RegisterRequest {
  username: string
  fullName: string
  email: string
  password: string
}

// /auth/login va /auth/register javobi — token shu yerda keladi
export interface AuthResponse {
  _id: string
  username: string
  fullName: string
  email: string
  avatar?: string
  bio?: string
  token: string
}

// /auth/me javobi — joriy foydalanuvchi
export interface AuthUser {
  _id: string
  username: string
  fullName: string
  email: string
  avatar?: string
  bio?: string
  website?: string
  gender?: 'male' | 'female' | 'other' | ''
  followers: string[]
  following: string[]
  isPrivate: boolean
}
