import { useState } from 'react'
import { UserAvatar } from '@/entities/user'
import { useCurrentUser } from '@/features/auth/model/store'
import { notifyAction } from '@/features/notifications/model/store'
import { isOwnPost } from '@/features/post/model/store'
import { resolveMediaUrl } from '@/shared/lib/media'
import { socialStore } from '../model/interactions'
import type { FeedPostData } from '@/pages/feed/model/mock'

interface CommentsModalProps {
  open: boolean
  post: FeedPostData
  onClose: () => void
}

export const CommentsModal = ({ open, post, onClose }: CommentsModalProps) => {
  const { data: me } = useCurrentUser()
  const [text, setText] = useState('')
  const [, tick] = useState(0)
  const comments = socialStore.getComments(post.id)

  if (!open) return null

  const submit = () => {
    if (!text.trim() || !me) return
    const commentText = text.trim()
    socialStore.addComment({
      id: `c-${Date.now()}`,
      postId: post.id,
      userId: me._id,
      username: me.username,
      avatar: resolveMediaUrl(me.avatar),
      text: commentText,
      createdAt: Date.now(),
    })
    setText('')
    tick((n) => n + 1)

    if (!isOwnPost(post, me._id)) {
      notifyAction({
        toUserId: post.userId,
        type: 'comment',
        fromUserId: me._id,
        fromUsername: me.username,
        fromAvatar: resolveMediaUrl(me.avatar),
        postId: post.id,
        text: `izoh qoldirdi: «${commentText.slice(0, 30)}»`,
      })
    }
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center bg-black/65 sm:items-center" onClick={onClose}>
      <div
        className="flex max-h-[85vh] w-full max-w-[400px] flex-col overflow-hidden rounded-t-2xl bg-white sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative border-b border-gray-200 px-4 py-3 text-center">
          <h2 className="text-base font-semibold">Izohlar</h2>
          <button type="button" onClick={onClose} className="absolute right-3 top-1/2 -translate-y-1/2 text-2xl text-gray-500">×</button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-3">
          {comments.length === 0 ? (
            <p className="py-8 text-center text-sm text-gray-500">Birinchi izohni yozing</p>
          ) : (
            <div className="space-y-4">
              {comments.map((c) => (
                <div key={c.id} className="flex gap-3">
                  <UserAvatar src={c.avatar} username={c.username} size={32} />
                  <div>
                    <p className="text-sm">
                      <span className="mr-1 font-semibold">{c.username}</span>
                      {c.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {me && (
          <div className="flex items-center gap-2 border-t border-gray-200 px-3 py-3">
            <UserAvatar src={resolveMediaUrl(me.avatar)} username={me.username} size={32} />
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && submit()}
              placeholder="Izoh qo'shing..."
              className="flex-1 text-sm outline-none placeholder:text-gray-400"
            />
            <button
              type="button"
              disabled={!text.trim()}
              onClick={submit}
              className="text-sm font-semibold text-[#0095f6] disabled:opacity-40"
            >
              Yuborish
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
