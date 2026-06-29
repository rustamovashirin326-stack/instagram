import { useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import { userApi } from '@/entities/user/api/userApi'
import { useUserPosts } from '@/features/post'
import { POSTS, SUGGESTIONS } from './model/mock'
import { FeedPost } from './ui/FeedPost'
import { FollowingStrip } from './ui/FollowingStrip'
import { StoriesBar } from './ui/StoriesBar'
import { SuggestionsSidebar } from './ui/SuggestionsSidebar'

export default function FeedPage() {
  const userPosts = useUserPosts()

  const { data: suggestions = [] } = useQuery({
    queryKey: ['suggestions'],
    queryFn: userApi.getSuggestions,
    retry: false,
  })

  const apiSuggestions = suggestions.map((u) => ({
    id: u._id,
    username: u.username,
    avatar: u.avatar,
    subtitle: u.subtitle ?? 'Siz uchun tavsiya',
  }))

  const allPosts = useMemo(
    () => [...userPosts, ...POSTS].sort((a, b) => (b.createdAt ?? 0) - (a.createdAt ?? 0)),
    [userPosts],
  )

  return (
    <div className="flex w-full justify-center px-3 py-4 sm:px-4 sm:py-6">
      <div className="flex w-full max-w-[935px] items-start justify-center gap-0 lg:gap-8 xl:gap-16">
        <div className="w-full min-w-0 max-w-[470px]">
          <FollowingStrip />
          <StoriesBar />
          <div>
            {allPosts.map((post) => (
              <FeedPost key={post.id} post={post} />
            ))}
          </div>
        </div>

        <SuggestionsSidebar fallbackSuggestions={SUGGESTIONS} apiSuggestions={apiSuggestions} />
      </div>
    </div>
  )
}
