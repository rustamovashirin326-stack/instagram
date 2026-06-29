import { useFollow, useUnfollow } from '../model/store'
import { isLocalUserId, localFollow } from '../model/localFollow'
import { followingMeta } from '../model/followingMeta'
import { useFollowState } from '../model/useFollowState'
import { notifyAction } from '@/features/notifications/model/store'
import { resolveMediaUrl } from '@/shared/lib/media'
import { useCurrentUser } from '@/features/auth/model/store'

interface FollowButtonProps {
  userId: string
  username?: string
  avatar?: string
  isFollowing?: boolean
  size?: 'sm' | 'md'
  variant?: 'text' | 'pill'
}

export const FollowButton = ({
  userId,
  username,
  avatar,
  isFollowing: initial = false,
  size = 'sm',
  variant = 'text',
}: FollowButtonProps) => {
  const { data: me } = useCurrentUser()
  const following = useFollowState(userId, initial)
  const { mutate: follow, isPending: followingPending } = useFollow()
  const { mutate: unfollow, isPending: unfollowingPending } = useUnfollow()
  const loading = followingPending || unfollowingPending

  const saveMeta = () => {
    if (username) {
      followingMeta.save({ id: userId, username, avatar })
    }
  }

  const notifyFollowed = () => {
    if (!username || !me) return
    notifyAction({
      toUserId: userId,
      type: 'follow',
      fromUserId: me._id,
      fromUsername: me.username,
      fromAvatar: resolveMediaUrl(me.avatar),
      text: 'sizga obuna bo\'ldi.',
    })
  }

  const handleClick = () => {
    const next = !following

    if (isLocalUserId(userId)) {
      localFollow.toggle(userId, next)
      if (next) {
        saveMeta()
        notifyFollowed()
      }
      return
    }

    if (next) {
      saveMeta()
      follow(userId, { onSuccess: notifyFollowed })
    } else {
      unfollow(userId)
    }
  }

  if (following) {
    const followedClass =
      variant === 'pill'
        ? 'rounded-lg border border-gray-300 bg-gray-100 px-4 py-1.5 text-sm font-semibold text-gray-900 hover:bg-gray-200'
        : size === 'md'
          ? 'rounded-lg border border-gray-300 bg-gray-100 px-4 py-1.5 text-sm font-semibold text-gray-900 hover:bg-gray-200'
          : 'rounded-lg border border-gray-300 bg-gray-50 px-3 py-1 text-xs font-semibold text-gray-900 hover:bg-gray-100'

    return (
      <button
        type="button"
        disabled={loading}
        onClick={handleClick}
        className={`shrink-0 transition disabled:opacity-50 ${followedClass}`}
      >
        {loading ? '...' : 'Obuna'}
      </button>
    )
  }

  const followClass =
    variant === 'pill'
      ? 'rounded-lg bg-[#0095f6] px-4 py-1.5 text-sm font-semibold text-white hover:bg-[#1877f2] active:bg-[#1877f2]'
      : size === 'md'
        ? 'rounded-lg bg-[#0095f6] px-4 py-1.5 text-sm font-semibold text-white hover:bg-[#1877f2]'
        : 'text-xs font-semibold text-[#0095f6] hover:text-[#1877f2]'

  return (
    <button
      type="button"
      disabled={loading}
      onClick={handleClick}
      className={`shrink-0 transition disabled:opacity-50 ${followClass}`}
    >
      {loading ? '...' : 'Obuna bo\'lish'}
    </button>
  )
}
