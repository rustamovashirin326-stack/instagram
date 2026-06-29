// features/auth/model/types.ts

export interface LoginRequest {
  identifier: string
  password: string
}

export interface RegisterRequest {
  username: string
  fullName: string
  email: string
  password: string
}

export interface UpdateProfileRequest {
  fullName?: string
  bio?: string
  website?: string
  gender?: 'male' | 'female' | 'other' | ''
}

export interface AuthResponse {
  _id: string
  username: string
  fullName: string
  email: string
  avatar?: string
  bio?: string
  token: string
}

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
