import { useMutation, useQueryClient } from '@tanstack/react-query'
import { userApi } from '@/entities/user/api/userApi'
import type { AuthUser } from '@/features/auth/model/types'
import { normalizeUserId } from '@/shared/lib/userId'

const AUTH_USER_KEY = ['auth', 'me'] as const

export { useIsFollowing, useFollowState, useAllFollowingIds } from './useFollowState'

export const useFollow = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (userId: string) => userApi.follow(userId),
    onMutate: async (userId) => {
      await queryClient.cancelQueries({ queryKey: AUTH_USER_KEY })
      const prev = queryClient.getQueryData<AuthUser>(AUTH_USER_KEY)
      if (prev && !prev.following.some((id) => normalizeUserId(id) === userId)) {
        queryClient.setQueryData<AuthUser>(AUTH_USER_KEY, {
          ...prev,
          following: [...prev.following, userId],
        })
      }
      return { prev }
    },
    onError: (_err, _userId, ctx) => {
      if (ctx?.prev) queryClient.setQueryData(AUTH_USER_KEY, ctx.prev)
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: AUTH_USER_KEY })
      queryClient.invalidateQueries({ queryKey: ['users'] })
      queryClient.invalidateQueries({ queryKey: ['suggestions'] })
    },
  })
}

export const useUnfollow = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (userId: string) => userApi.unfollow(userId),
    onMutate: async (userId) => {
      await queryClient.cancelQueries({ queryKey: AUTH_USER_KEY })
      const prev = queryClient.getQueryData<AuthUser>(AUTH_USER_KEY)
      if (prev) {
        queryClient.setQueryData<AuthUser>(AUTH_USER_KEY, {
          ...prev,
          following: prev.following.filter((id) => normalizeUserId(id) !== userId),
        })
      }
      return { prev }
    },
    onError: (_err, _userId, ctx) => {
      if (ctx?.prev) queryClient.setQueryData(AUTH_USER_KEY, ctx.prev)
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: AUTH_USER_KEY })
      queryClient.invalidateQueries({ queryKey: ['users'] })
      queryClient.invalidateQueries({ queryKey: ['suggestions'] })
    },
  })
}
