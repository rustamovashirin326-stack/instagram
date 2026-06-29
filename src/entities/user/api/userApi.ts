import { api } from '@/shared/api/instance'
import type { SuggestedUser, User, UserProfile } from '../model/types'

export const userApi = {
  search: (query: string) =>
    api.get<User[]>(`/users?search=${encodeURIComponent(query)}`),

  getByUsername: (username: string) =>
    api.get<UserProfile>(`/users/${encodeURIComponent(username)}`),

  getSuggestions: () => api.get<SuggestedUser[]>('/users/suggestions'),

  follow: (userId: string) =>
    api.post<{ message: string }>(`/users/${userId}/follow`),

  unfollow: (userId: string) =>
    api.delete<{ message: string }>(`/users/${userId}/follow`),

  getFollowing: async (userId: string) => {
    try {
      return await api.get<User[]>(`/users/${userId}/following`)
    } catch {
      return []
    }
  },

  getFollowers: async (userId: string) => {
    try {
      return await api.get<User[]>(`/users/${userId}/followers`)
    } catch {
      return []
    }
  },
}
