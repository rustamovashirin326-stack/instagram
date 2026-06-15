// entities/user/api/userApi.ts
// User endpointlari — global `api` instance orqali

import { api } from '@/shared/api/instance'
import type { User } from '../model/types'

export const userApi = {
  // GET /users?search=... — username/fullName bo'yicha qidirish
  search: (query: string) =>
    api.get<User[]>(`/users?search=${encodeURIComponent(query)}`),
}
