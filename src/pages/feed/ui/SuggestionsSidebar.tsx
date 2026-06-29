import { POSTS, SUGGESTIONS, STORIES, type Suggestion } from '../model/mock'
import { UserAvatar } from '@/entities/user'
import { FollowButton } from '@/features/follow/ui/FollowButton'
import { useFollowState, useAllFollowingIds } from '@/features/follow/model/useFollowState'
import { resolveMediaUrl } from '@/shared/lib/media'

export interface KnownUser {
  id: string
  username: string
  avatar?: string
  subtitle?: string
}

export const buildKnownUsers = (): Map<string, KnownUser> => {
  const map = new Map<string, KnownUser>()

  POSTS.forEach((p) =>
    map.set(p.userId, { id: p.userId, username: p.username, avatar: p.avatar }),
  )
  SUGGESTIONS.forEach((s) =>
    map.set(s.id, { id: s.id, username: s.username, avatar: s.avatar, subtitle: s.subtitle }),
  )
  STORIES.forEach((s) => {
    if (!map.has(s.id)) {
      map.set(s.id, { id: s.id, username: s.username, avatar: s.avatar })
    }
  })

  return map
}

interface UserRowProps {
  user: KnownUser
}

const UserRow = ({ user }: UserRowProps) => {
  const isFollowing = useFollowState(user.id)

  return (
    <div className="flex items-center justify-between gap-2 py-1">
      <div className="flex min-w-0 items-center gap-3">
        <UserAvatar
          src={resolveMediaUrl(user.avatar)}
          username={user.username}
          size={44}
        />
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-gray-900">{user.username}</p>
          <p className="truncate text-xs text-gray-500">
            {isFollowing ? 'Obuna bo\'lgansiz' : user.subtitle ?? 'Siz uchun tavsiya'}
          </p>
        </div>
      </div>
      <FollowButton
        userId={user.id}
        username={user.username}
        avatar={user.avatar}
        isFollowing={isFollowing}
      />
    </div>
  )
}

interface SuggestionsSidebarProps {
  fallbackSuggestions?: Suggestion[]
  apiSuggestions?: KnownUser[]
}

const FOOTER_LINKS = [
  'Ma\'lumot', 'Yordam', 'Matbuot', 'API', 'Vakansiyalar',
  'Maxfiylik', 'Shartlar', 'Manzillar', 'Til', 'Meta Verified',
]

export const SuggestionsSidebar = ({
  fallbackSuggestions = [],
  apiSuggestions = [],
}: SuggestionsSidebarProps) => {
  const followingIds = useAllFollowingIds()
  const knownUsers = buildKnownUsers()

  apiSuggestions.forEach((u) => knownUsers.set(u.id, u))
  fallbackSuggestions.forEach((u) => {
    if (!knownUsers.has(u.id)) {
      knownUsers.set(u.id, { id: u.id, username: u.username, avatar: u.avatar, subtitle: u.subtitle })
    }
  })

  const followedUsers = followingIds
    .map((id) => knownUsers.get(id))
    .filter((u): u is KnownUser => !!u)

  const suggestionUsers = [...knownUsers.values()].filter(
    (u) => !followingIds.includes(u.id),
  )

  return (
    <aside className="sticky top-6 hidden w-[293px] shrink-0 pt-2 lg:block">
      {followedUsers.length > 0 && (
        <section className="mb-8">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-sm font-semibold text-gray-900">Obunalar</p>
            <span className="text-xs font-medium text-gray-500">{followedUsers.length}</span>
          </div>
          <div className="space-y-1">
            {followedUsers.map((user) => (
              <UserRow key={user.id} user={user} />
            ))}
          </div>
        </section>
      )}

      {suggestionUsers.length > 0 && (
        <section className="mb-8">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-sm font-semibold text-gray-500">Siz uchun tavsiyalar</p>
            <button type="button" className="text-xs font-semibold text-gray-900 hover:text-gray-600">
              Hammasi
            </button>
          </div>
          <div className="space-y-1">
            {suggestionUsers.slice(0, 5).map((user) => (
              <UserRow key={user.id} user={user} />
            ))}
          </div>
        </section>
      )}

      <footer className="text-[11px] leading-4 text-gray-400">
        <div className="mb-3 flex flex-wrap gap-x-2 gap-y-1">
          {FOOTER_LINKS.map((link) => (
            <a key={link} href="#" className="hover:underline">{link}</a>
          ))}
        </div>
        <p>© 2026 Instagram from Meta</p>
      </footer>
    </aside>
  )
}
