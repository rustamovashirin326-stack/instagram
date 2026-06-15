// shared/api/interceptors.ts
// So'rov va javob interceptorlari — token qo'shish va 401 ni ushlash

import { session } from '@/shared/lib/session'

// Request interceptor: har bir so'rovga Authorization header qo'shadi
export const attachAuthHeader = (headers: Headers): Headers => {
  const token = session.getToken()
  if (token) {
    headers.set('Authorization', `Bearer ${token}`)
  }
  return headers
}

// Response interceptor: 401 bo'lsa tokenni o'chiradi va login sahifaga yo'naltiradi
export const handleUnauthorized = (response: Response): void => {
  if (response.status === 401) {
    session.removeToken()
    if (window.location.pathname !== '/login') {
      window.location.href = '/login'
    }
  }
}
