import { useState } from 'react'
import { UserAvatar } from '@/entities/user'
import { FollowButton } from '@/features/follow/ui/FollowButton'
import { useCurrentUser } from '@/features/auth/model/store'
import { notifyAction } from '@/features/notifications/model/store'
import {
  CommentsModal,
  socialStore,
  usePostComments,
  usePostLikeCount,
  usePostLiked,
  usePostSaved,
  userPostsStore,
  isOwnPost,
} from '@/features/post'
import { resolveMediaUrl } from '@/shared/lib/media'
import { PostCommentIcon, PostLikeIcon, PostSaveIcon, PostShareIcon } from '@/shared/ui/post-icons'
import type { FeedPostData } from '../model/mock'

interface FeedPostProps {
  post: FeedPostData
}

const formatCount = (count: number) => {
  if (count >= 1_000_000) return `${(count / 1_000_000).toFixed(1).replace('.0', '')} mln`
  if (count >= 1000) return `${(count / 1000).toFixed(count >= 10000 ? 0 : 1).replace('.0', '')} ming`
  return count.toLocaleString('ru-RU')
}

export const FeedPost = ({ post }: FeedPostProps) => {
  const { data: me } = useCurrentUser()
  const [menuOpen, setMenuOpen] = useState(false)
  const [commentsOpen, setCommentsOpen] = useState(false)
  const [, tick] = useState(0)

  const own = isOwnPost(post, me?._id)
  const liked = usePostLiked(post.id, me?._id)
  const saved = usePostSaved(post.id, me?._id)
  const likeCount = usePostLikeCount(post.id, post.likes)
  const comments = usePostComments(post.id)
  const commentCount = post.comments + comments.length
  const imageSrc = resolveMediaUrl(post.imageUrl) ?? post.imageUrl

  const refresh = () => tick((n) => n + 1)

  const toggleLike = () => {
    if (!me) return
    const nowLiked = socialStore.toggleLike(post.id, me._id)
    if (nowLiked && !own) {
      notifyAction({
        toUserId: post.userId,
        type: 'like',
        fromUserId: me._id,
        fromUsername: me.username,
        fromAvatar: resolveMediaUrl(me.avatar),
        postId: post.id,
        text: 'postingizni yoqtirdi.',
      })
    }
    refresh()
  }

  const toggleSave = () => {
    if (!me) return
    socialStore.toggleSave(post.id, me._id)
    refresh()
  }

  const deletePost = () => {
    if (!window.confirm('Postni o\'chirmoqchimisiz?')) return
    userPostsStore.remove(post.id)
    socialStore.removePostData(post.id)
    setMenuOpen(false)
  }

  return (
    <>
      <article className="mb-4 border-b border-gray-200 bg-white pb-3 last:border-b-0">
        <div className="flex items-center justify-between gap-3 px-3 py-3">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <div className="story-ring shrink-0">
              <div className="rounded-full bg-white p-[2px]">
                <UserAvatar src={resolveMediaUrl(post.avatar) ?? post.avatar} username={post.username} size={32} />
              </div>
            </div>
            <div className="flex min-w-0 flex-1 items-center gap-1 text-sm">
              <span className="truncate font-semibold">{post.username}</span>
              {post.isVerified && (
                <svg className="h-3.5 w-3.5 shrink-0 text-[#0095f6]" viewBox="0 0 40 40" fill="currentColor">
                  <path d="M19.998 3.094 14.638 3l-7.972 7.972L3.094 19.998l-.094 5.36 5.36.094 7.972 7.972 5.36.094 5.36-.094 7.972-7.972.094-5.36-.094-5.36-7.972-7.972-5.36-.094-5.36.094zM17.06 24.28l-3.28-3.28-1.94 1.94 5.22 5.22 11.06-11.06-1.94-1.94-9.12 9.12z" />
                </svg>
              )}
              <span className="text-gray-400">•</span>
              <span className="shrink-0 text-xs text-gray-500">{post.timeAgo}</span>
            </div>
          </div>
          <div className="relative flex items-center gap-2">
            {!own && (
              <FollowButton userId={post.userId} username={post.username} avatar={post.avatar} variant="pill" />
            )}
            <button type="button" onClick={() => setMenuOpen(!menuOpen)} className="p-1" aria-label="Ko'proq">
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                <circle cx="12" cy="5" r="1.5" /><circle cx="12" cy="12" r="1.5" /><circle cx="12" cy="19" r="1.5" />
              </svg>
            </button>
            {menuOpen && own && (
              <div className="absolute right-0 top-8 z-20 min-w-[140px] rounded-lg border border-gray-200 bg-white py-1 shadow-lg">
                <button
                  type="button"
                  onClick={deletePost}
                  className="w-full px-4 py-2 text-left text-sm font-semibold text-red-600 hover:bg-gray-50"
                >
                  O'chirish
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="relative aspect-square w-full overflow-hidden bg-gray-100">
          {imageSrc ? (
            <img src={imageSrc} alt={post.imageAlt} loading="lazy" draggable={false} className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gray-200 text-gray-400">Rasm yo'q</div>
          )}
        </div>

        <div className="flex items-center justify-between px-3 pt-3">
          <div className="flex items-center gap-4">
            <button type="button" onClick={toggleLike} className="transition active:scale-110" aria-label="Yoqtirish">
              <PostLikeIcon className={`h-6 w-6 ${liked ? 'text-red-500 like-animation' : ''}`} filled={liked} />
            </button>
            <button type="button" onClick={() => setCommentsOpen(true)} className="transition active:scale-110" aria-label="Izoh">
              <PostCommentIcon />
            </button>
            <button type="button" className="transition active:scale-110" aria-label="Ulashish">
              <PostShareIcon />
            </button>
          </div>
          <button type="button" onClick={toggleSave} className="transition active:scale-110" aria-label="Saqlash">
            <PostSaveIcon filled={saved} />
          </button>
        </div>

        <div className="space-y-1 px-3 pt-2">
          <p className="text-sm font-semibold">{formatCount(likeCount)} ta yoqtirish</p>
          <p className="text-sm leading-snug">
            <span className="mr-1 font-semibold">{post.username}</span>
            {post.caption}
          </p>
          {post.hashtags && <p className="text-sm text-[#00376b]">{post.hashtags}</p>}
          {commentCount > 0 && (
            <button type="button" onClick={() => setCommentsOpen(true)} className="text-sm text-gray-500">
              {formatCount(commentCount)} ta izohni ko'rish
            </button>
          )}
          {comments.slice(-2).map((c) => (
            <p key={c.id} className="text-sm">
              <span className="mr-1 font-semibold">{c.username}</span>
              {c.text}
            </p>
          ))}
        </div>
      </article>

      <CommentsModal open={commentsOpen} post={post} onClose={() => { setCommentsOpen(false); refresh() }} />
    </>
  )
}
