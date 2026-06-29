import { useMemo, useState } from 'react'
import { UserAvatar } from '@/entities/user'
import { useCurrentUser } from '@/features/auth/model/store'
import { useAllFollowingIds } from '@/features/follow/model/useFollowState'
import { CreateStoryModal, StoryViewer, canViewStory, useStories } from '@/features/story'
import type { StoryData } from '@/features/story/model/store'
import { resolveMediaUrl } from '@/shared/lib/media'
import { normalizeUserIds } from '@/shared/lib/userId'
import { avatarUrl } from '@/shared/assets/demoMedia'

export const StoriesBar = () => {
  const { data: me } = useCurrentUser()
  const allStories = useStories()
  const followingIds = useAllFollowingIds()
  const myFollowers = normalizeUserIds(me?.followers)

  const [createOpen, setCreateOpen] = useState(false)
  const [viewerStories, setViewerStories] = useState<StoryData[] | null>(null)
  const [viewerStart, setViewerStart] = useState(0)

  const visibleStories = useMemo(
    () =>
      allStories.filter((s) =>
        canViewStory(s.userId, me?._id, followingIds, myFollowers),
      ),
    [allStories, me?._id, followingIds, myFollowers],
  )

  const storyUsers = useMemo(() => {
    const map = new Map<string, StoryData[]>()
    visibleStories.forEach((s) => {
      const key = s.userId
      if (!map.has(key)) map.set(key, [])
      map.get(key)!.push(s)
    })
    return [...map.entries()]
  }, [visibleStories])

  const openUserStories = (userId: string) => {
    const list = visibleStories.filter((s) => s.userId === userId)
    if (list.length) {
      setViewerStories(list)
      setViewerStart(0)
    }
  }

  const myStories = me ? visibleStories.filter((s) => s.userId === me._id) : []

  return (
    <>
      <div className="mb-4 overflow-hidden rounded-lg border border-gray-200 bg-white py-4 shadow-sm">
        <div className="scrollbar-hide flex gap-4 overflow-x-auto px-4">
          {me && (
            <button
              type="button"
              onClick={() => myStories.length ? openUserStories(me._id) : setCreateOpen(true)}
              className="flex w-[66px] shrink-0 flex-col items-center gap-1"
            >
              <div className="relative">
                <div className={myStories.length ? 'story-ring rounded-full p-[2px]' : ''}>
                  <div className="rounded-full bg-white p-[2px]">
                    <UserAvatar
                      src={resolveMediaUrl(me.avatar) ?? avatarUrl(me.username)}
                      username={me.username}
                      size={56}
                    />
                  </div>
                </div>
                <span
                  onClick={(e) => { e.stopPropagation(); setCreateOpen(true) }}
                  className="absolute -bottom-0.5 -right-0.5 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full border-2 border-white bg-[#0095f6] text-xs font-bold text-white"
                >
                  +
                </span>
              </div>
              <span className="w-full truncate text-center text-[11px] text-gray-900">
                {myStories.length ? 'Hikoyangiz' : 'Hikoya qo\'shish'}
              </span>
            </button>
          )}

          {storyUsers
            .filter(([uid]) => me && uid !== me._id)
            .map(([userId, stories]) => {
              const first = stories[0]
              return (
                <button
                  key={userId}
                  type="button"
                  onClick={() => openUserStories(userId)}
                  className="flex w-[66px] shrink-0 flex-col items-center gap-1 transition hover:opacity-80"
                >
                  <div className="story-ring rounded-full p-[2px]">
                    <div className="rounded-full bg-white p-[2px]">
                      <UserAvatar
                        src={first.avatar ?? avatarUrl(first.username)}
                        username={first.username}
                        size={56}
                      />
                    </div>
                  </div>
                  <span className="w-full truncate text-center text-[11px] text-gray-900">
                    {first.username}
                  </span>
                </button>
              )
            })}

          {storyUsers.length === 0 && !me && (
            <p className="py-4 text-sm text-gray-500">Hikoyalar yo'q</p>
          )}
        </div>
      </div>

      <CreateStoryModal open={createOpen} onClose={() => setCreateOpen(false)} />

      {viewerStories && (
        <StoryViewer
          stories={viewerStories}
          startIndex={viewerStart}
          onClose={() => setViewerStories(null)}
        />
      )}
    </>
  )
}
