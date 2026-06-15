// shared/config/env.ts
// Global muhit sozlamalari — API manzili shu yerda saqlanadi

export const env = {
  API_URL: 'https://adetal-ff-production.up.railway.app/api',
} as const

export const API_URL = env.API_URL
