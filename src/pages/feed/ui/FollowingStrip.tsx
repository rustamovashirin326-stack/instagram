import { useState } from 'react'
import { UserAvatar } from '@/entities/user'
import { FollowListModal } from '@/features/follow/ui/FollowListModal'
import { useAllFollowingIds } from '@/features/follow/model/useFollowState'
import { resolveMediaUrl } from '@/shared/lib/media'
import { buildKnownUsers } from './SuggestionsSidebar'

export const FollowingStrip = () => {
  const followingIds = useAllFollowingIds()
  const knownUsers = buildKnownUsers()
  const [open, setOpen] = useState(false)

  const followed = followingIds
    .map((id) => knownUsers.get(id))
    .filter((u): u is NonNullable<typeof u> => !!u)

  if (followed.length === 0) return null

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="mb-4 w-full rounded-lg border border-gray-200 bg-white p-3 text-left shadow-sm transition hover:bg-gray-50 lg:hidden"
      >
        <p className="mb-3 text-sm font-semibold text-gray-900">
          Obunalar <span className="text-gray-500">({followed.length})</span>
        </p>
        <div className="scrollbar-hide flex gap-4 overflow-x-auto">
          {followed.map((user) => (
            <div key={user.id} className="flex w-16 shrink-0 flex-col items-center gap-1">
              <UserAvatar
                src={resolveMediaUrl(user.avatar)}
                username={user.username}
                size={52}
              />
              <span className="w-full truncate text-center text-[10px] font-medium">
                {user.username}
              </span>
            </div>
          ))}
        </div>
      </button>

      <FollowListModal
        open={open}
        type="following"
        userIds={followingIds}
        title="Obunalar"
        onClose={() => setOpen(false)}
      />
    </>
  )
}
