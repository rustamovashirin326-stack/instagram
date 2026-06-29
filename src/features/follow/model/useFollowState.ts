import { useCurrentUser } from '@/features/auth/model/store'
import { normalizeUserId, normalizeUserIds } from '@/shared/lib/userId'
import { useLocalFollowingIds } from './localFollow'

export const useIsFollowing = (userId: string, fallback = false) => {
  const { data: me } = useCurrentUser()
  if (!me) return fallback
  const target = normalizeUserId(userId)
  return me.following.some((id) => normalizeUserId(id) === target)
}

export const useFollowState = (userId: string, fallback = false) => {
  const serverFollowing = useIsFollowing(userId, fallback)
  const localIds = useLocalFollowingIds()
  const target = normalizeUserId(userId)
  return serverFollowing || localIds.includes(target)
}

export const useAllFollowingIds = () => {
  const { data: me } = useCurrentUser()
  const localIds = useLocalFollowingIds()

  const ids = new Set(normalizeUserIds(me?.following))
  localIds.forEach((id) => ids.add(normalizeUserId(id)))
  return [...ids]
}
