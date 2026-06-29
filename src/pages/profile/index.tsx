import { useEffect, useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Link, useParams } from 'react-router-dom'
import { userApi } from '@/entities/user/api/userApi'
import { UserAvatar } from '@/entities/user'
import { FollowButton } from '@/features/follow/ui/FollowButton'
import { FollowListModal, type FollowListType } from '@/features/follow/ui/FollowListModal'
import { followingMeta } from '@/features/follow/model/followingMeta'
import { useAllFollowingIds } from '@/features/follow/model/useFollowState'
import { useCurrentUser } from '@/features/auth/model/store'
import { useUserPosts, userPostsStore, socialStore } from '@/features/post'
import { messagesPanel } from '@/features/messages'
import { resolveMediaUrl } from '@/shared/lib/media'
import { normalizeUserIds } from '@/shared/lib/userId'
import { PATHS } from '@/shared/config/routes'

export default function ProfilePage() {
  const { username } = useParams()
  const { data: me } = useCurrentUser()
  const userPosts = useUserPosts()
  const localFollowingIds = useAllFollowingIds()
  const [listModal, setListModal] = useState<FollowListType | null>(null)

  const { data: profile, isLoading, error } = useQuery({
    queryKey: ['users', username],
    queryFn: () => userApi.getByUsername(username!),
    enabled: !!username,
  })

  useQuery({
    queryKey: ['suggestions'],
    queryFn: async () => {
      const list = await userApi.getSuggestions()
      followingMeta.saveMany(
        list.map((u) => ({ id: u._id, username: u.username, avatar: u.avatar, fullName: u.fullName })),
      )
      return list
    },
    retry: false,
  })

  useEffect(() => {
    if (profile) {
      followingMeta.save({
        id: profile._id,
        username: profile.username,
        avatar: profile.avatar,
        fullName: profile.fullName,
      })
    }
  }, [profile])

  const isOwnProfile = me?.username === username

  const postCount = useMemo(
    () => (isOwnProfile ? userPosts.length : 0),
    [isOwnProfile, userPosts],
  )

  const followingIds = useMemo(() => {
    if (!profile) return []
    const ids = new Set(normalizeUserIds(profile.following))
    if (isOwnProfile) localFollowingIds.forEach((id) => ids.add(id))
    return [...ids]
  }, [profile, isOwnProfile, localFollowingIds])

  const followersIds = normalizeUserIds(profile?.followers)

  const ownPosts = isOwnProfile ? userPosts : []

  const deletePost = (postId: string) => {
    if (!window.confirm('Postni o\'chirmoqchimisiz?')) return
    userPostsStore.remove(postId)
    socialStore.removePostData(postId)
  }

  if (isLoading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-gray-300 border-t-gray-800" />
      </div>
    )
  }

  if (error || !profile) {
    return (
      <div className="py-20 text-center text-sm text-gray-500">
        Foydalanuvchi topilmadi
      </div>
    )
  }

  const openList = (type: FollowListType) => setListModal(type)

  return (
    <div className="mx-auto max-w-[935px] px-4 py-8">
      <header className="mb-8 flex flex-col items-center gap-6 sm:flex-row sm:items-start sm:gap-10">
        <div className="story-ring rounded-full p-[3px]">
          <div className="rounded-full bg-white p-[3px]">
            <UserAvatar
              src={resolveMediaUrl(profile.avatar)}
              username={profile.username}
              size={150}
              className="sm:h-[150px] sm:w-[150px]"
            />
          </div>
        </div>

        <div className="flex-1 text-center sm:text-left">
          <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-start sm:gap-4">
            <h2 className="text-xl font-normal">{profile.username}</h2>

            {isOwnProfile ? (
              <Link
                to={PATHS.SETTINGS}
                className="rounded-lg bg-gray-100 px-4 py-1.5 text-sm font-semibold hover:bg-gray-200"
              >
                Profilni tahrirlash
              </Link>
            ) : (
              <>
                <FollowButton
                  userId={profile._id}
                  username={profile.username}
                  avatar={profile.avatar}
                  isFollowing={profile.isFollowing}
                  size="md"
                />
                <button
                  type="button"
                  onClick={() =>
                    messagesPanel.openWithPeer({
                      id: profile._id,
                      username: profile.username,
                      avatar: resolveMediaUrl(profile.avatar),
                    })
                  }
                  className="rounded-lg border border-gray-300 bg-gray-100 px-4 py-1.5 text-sm font-semibold hover:bg-gray-200"
                >
                  Xabar
                </button>
              </>
            )}
          </div>

          <ul className="mt-5 flex justify-center gap-10 sm:justify-start">
            <li className="text-base">
              <span className="font-semibold">{postCount}</span>{' '}
              <span className="text-gray-900">post</span>
            </li>
            <li>
              <button
                type="button"
                onClick={() => openList('followers')}
                className="text-base hover:opacity-70"
              >
                <span className="font-semibold">{followersIds.length}</span>{' '}
                <span>obunachi</span>
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => openList('following')}
                className="text-base hover:opacity-70"
              >
                <span className="font-semibold">{followingIds.length}</span>{' '}
                <span>obuna</span>
              </button>
            </li>
          </ul>

          <div className="mt-4">
            <p className="font-semibold">{profile.fullName}</p>
            {profile.bio && <p className="mt-1 text-sm leading-snug">{profile.bio}</p>}
            {profile.website && (
              <a
                href={profile.website.startsWith('http') ? profile.website : `https://${profile.website}`}
                target="_blank"
                rel="noreferrer"
                className="mt-1 block text-sm font-semibold text-[#00376b]"
              >
                {profile.website}
              </a>
            )}
          </div>
        </div>
      </header>

      {/* Postlar grid */}
      <div className="border-t border-gray-200">
        <div className="flex justify-center gap-12 border-b border-gray-200">
          <button type="button" className="flex items-center gap-2 border-t border-black py-3 text-xs font-semibold uppercase tracking-wider">
            <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 24 24">
              <rect x="3" y="3" width="7" height="7" />
              <rect x="14" y="3" width="7" height="7" />
              <rect x="3" y="14" width="7" height="7" />
              <rect x="14" y="14" width="7" height="7" />
            </svg>
            Postlar
          </button>
        </div>

        {ownPosts.length > 0 ? (
          <div className="grid grid-cols-3 gap-0.5 sm:gap-1">
            {ownPosts.map((post) => (
              <div key={post.id} className="group relative aspect-square bg-gray-100">
                <img
                  src={resolveMediaUrl(post.imageUrl) ?? post.imageUrl}
                  alt=""
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => deletePost(post.id)}
                  className="absolute right-1.5 top-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-black/60 text-white sm:opacity-0 sm:transition group-hover:opacity-100"
                  aria-label="O'chirish"
                >
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center py-16 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border-2 border-black">
              <svg className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75V15.75M12 9.75v6M7.5 12.75V15.75" />
              </svg>
            </div>
            <p className="text-2xl font-light">Hozircha postlar yo'q</p>
            {isOwnProfile && (
              <p className="mt-2 text-sm text-gray-500">
                Birinchi suratingizni ulashish uchun <strong>Yaratish</strong> tugmasini bosing
              </p>
            )}
          </div>
        )}
      </div>

      <FollowListModal
        open={listModal === 'followers'}
        type="followers"
        userIds={followersIds}
        profileId={profile._id}
        title="Obunachilar"
        onClose={() => setListModal(null)}
      />
      <FollowListModal
        open={listModal === 'following'}
        type="following"
        userIds={followingIds}
        profileId={profile._id}
        title="Obunalar"
        onClose={() => setListModal(null)}
      />
    </div>
  )
}
