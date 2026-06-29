import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { userApi } from '@/entities/user/api/userApi'
import { UserAvatar } from '@/entities/user'
import { FollowButton } from '@/features/follow/ui/FollowButton'
import { useCurrentUser } from '@/features/auth/model/store'
import { buildKnownUsers } from '@/pages/feed/ui/SuggestionsSidebar'
import { resolveMediaUrl } from '@/shared/lib/media'
import { normalizeUserId } from '@/shared/lib/userId'
import { buildPath } from '@/shared/config/routes'
import { followingMeta } from '../model/followingMeta'
import type { UserMeta } from '../model/followingMeta'

export type FollowListType = 'followers' | 'following'

interface FollowListModalProps {
  open: boolean
  type: FollowListType
  userIds: string[]
  profileId?: string
  title: string
  onClose: () => void
}

const resolveUsers = (ids: string[]): UserMeta[] => {
  const known = buildKnownUsers()
  const fromMeta = followingMeta.resolve(ids)

  return fromMeta.map((u) => {
    const knownUser = known.get(u.id)
    if (knownUser) {
      return { id: u.id, username: knownUser.username, avatar: knownUser.avatar }
    }
    return u
  })
}

export const FollowListModal = ({
  open,
  type,
  userIds,
  profileId,
  title,
  onClose,
}: FollowListModalProps) => {
  const { data: me } = useCurrentUser()

  const { data: apiUsers, isLoading } = useQuery({
    queryKey: ['follow-list', type, profileId],
    queryFn: () =>
      type === 'following'
        ? userApi.getFollowing(profileId!)
        : userApi.getFollowers(profileId!),
    enabled: open && !!profileId,
    retry: false,
  })

  const users: UserMeta[] = apiUsers && apiUsers.length > 0
    ? apiUsers.map((u) => ({
        id: normalizeUserId(u._id),
        username: u.username,
        avatar: u.avatar,
        fullName: u.fullName,
      }))
    : resolveUsers(userIds)

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/65 p-4"
      onClick={onClose}
    >
      <div
        className="flex max-h-[min(400px,70vh)] w-full max-w-[400px] flex-col overflow-hidden rounded-xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative border-b border-gray-200 px-4 py-3 text-center">
          <h2 className="text-base font-semibold">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-2xl text-gray-500 hover:text-gray-800"
            aria-label="Yopish"
          >
            ×
          </button>
        </div>

        <div className="overflow-y-auto">
          {isLoading ? (
            <div className="flex justify-center py-12">
              <div className="h-7 w-7 animate-spin rounded-full border-2 border-gray-300 border-t-gray-800" />
            </div>
          ) : users.length === 0 ? (
            <p className="py-12 text-center text-sm text-gray-500">
              {type === 'followers' ? 'Hali obunachi yo\'q' : 'Hali obuna yo\'q'}
            </p>
          ) : (
            users.map((user) => (
              <div
                key={user.id}
                className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-gray-50"
              >
                <Link
                  to={buildPath.profile(user.username)}
                  onClick={onClose}
                  className="flex min-w-0 flex-1 items-center gap-3"
                >
                  <UserAvatar
                    src={resolveMediaUrl(user.avatar) ?? user.avatar}
                    username={user.username}
                    size={44}
                  />
                  <div className="min-w-0 text-left">
                    <p className="truncate text-sm font-semibold">{user.username}</p>
                    {user.fullName && (
                      <p className="truncate text-sm text-gray-500">{user.fullName}</p>
                    )}
                  </div>
                </Link>
                {me?._id !== user.id && (
                  <FollowButton
                    userId={user.id}
                    username={user.username}
                    avatar={user.avatar}
                  />
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
