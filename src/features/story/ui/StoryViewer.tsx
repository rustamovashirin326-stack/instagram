import { useEffect, useMemo, useState } from 'react'
import { UserAvatar } from '@/entities/user'
import { useCurrentUser } from '@/features/auth/model/store'
import { notifyAction } from '@/features/notifications/model/store'
import { resolveMediaUrl } from '@/shared/lib/media'
import { normalizeUserId } from '@/shared/lib/userId'
import { storyStore, useStories, type StoryData } from '../model/store'

interface StoryViewerProps {
  stories: StoryData[]
  startIndex?: number
  onClose: () => void
}

export const StoryViewer = ({ stories: initialStories, startIndex = 0, onClose }: StoryViewerProps) => {
  const { data: me } = useCurrentUser()
  const allStories = useStories()
  const ownerId = initialStories[0]?.userId

  const stories = useMemo(() => {
    if (!ownerId) return initialStories
    const uid = normalizeUserId(ownerId)
    return allStories.filter((s) => normalizeUserId(s.userId) === uid)
  }, [allStories, ownerId, initialStories])

  const [index, setIndex] = useState(startIndex)
  const [showViewers, setShowViewers] = useState(false)
  const [progress, setProgress] = useState(0)
  const [paused, setPaused] = useState(false)
  const [liked, setLiked] = useState(false)

  const story = stories[index]
  const isOwn = me && story && normalizeUserId(story.userId) === normalizeUserId(me._id)
  const viewers = story ? storyStore.getViewers(story.id) : []

  useEffect(() => {
    if (story && me) {
      setLiked(storyStore.isLiked(story.id, me._id))
    }
  }, [story?.id, me?._id])

  useEffect(() => {
    if (stories.length === 0) onClose()
    else if (index >= stories.length) setIndex(stories.length - 1)
  }, [stories.length, index, onClose])

  useEffect(() => {
    if (!story || !me) return
    if (!isOwn) {
      storyStore.recordView(story.id, {
        userId: me._id,
        username: me.username,
        avatar: resolveMediaUrl(me.avatar),
        viewedAt: Date.now(),
      })
    }
  }, [story?.id, me, isOwn])

  useEffect(() => {
    if (paused || showViewers) return
    setProgress(0)
    const duration = 5000
    const start = Date.now()
    const timer = setInterval(() => {
      const p = (Date.now() - start) / duration
      if (p >= 1) {
        if (index < stories.length - 1) setIndex((i) => i + 1)
        else onClose()
      } else {
        setProgress(p)
      }
    }, 50)
    return () => clearInterval(timer)
  }, [index, stories.length, onClose, paused, showViewers])

  if (!story) return null

  const next = () => {
    if (index < stories.length - 1) setIndex((i) => i + 1)
    else onClose()
  }

  const prev = () => {
    if (index > 0) setIndex((i) => i - 1)
  }

  const deleteStory = () => {
    storyStore.remove(story.id)
    if (stories.length <= 1) onClose()
    else if (index >= stories.length - 1) setIndex((i) => Math.max(0, i - 1))
  }

  const toggleLike = () => {
    if (!story || !me || isOwn) return
    const nowLiked = storyStore.toggleLike(story.id, me._id)
    setLiked(nowLiked)
    if (nowLiked) {
      notifyAction({
        toUserId: story.userId,
        type: 'story_like',
        fromUserId: me._id,
        fromUsername: me.username,
        fromAvatar: resolveMediaUrl(me.avatar),
        storyId: story.id,
        text: 'hikoyangizni yoqtirdi.',
      })
    }
  }

  return (
    <div className="fixed inset-0 z-[110] bg-black">
      <div className="absolute left-0 right-0 top-0 z-10 flex gap-1 px-2 pt-3">
        {stories.map((_, i) => (
          <div key={i} className="h-0.5 flex-1 overflow-hidden rounded-full bg-white/30">
            <div
              className="h-full bg-white transition-all"
              style={{ width: i < index ? '100%' : i === index ? `${progress * 100}%` : '0%' }}
            />
          </div>
        ))}
      </div>

      <div className="absolute left-0 right-0 top-6 z-10 flex items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <UserAvatar src={story.avatar} username={story.username} size={32} />
          <span className="text-sm font-semibold text-white">{story.username}</span>
        </div>
        <div className="flex items-center gap-3">
          {isOwn && (
            <button
              type="button"
              onClick={deleteStory}
              className="flex h-8 w-8 items-center justify-center rounded-full text-white hover:bg-white/20"
              aria-label="Hikoyani o'chirish"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          )}
          <button type="button" onClick={onClose} className="text-2xl text-white">×</button>
        </div>
      </div>

      <img src={story.imageUrl} alt="" className="h-full w-full object-contain" />

      {!isOwn && (
        <button
          type="button"
          onClick={toggleLike}
          className="absolute bottom-24 right-4 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-sm transition active:scale-110"
          aria-label="Hikoyani yoqtirish"
        >
          {liked ? (
            <svg className="h-7 w-7 text-red-500" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          ) : (
            <svg className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
            </svg>
          )}
        </button>
      )}

      <button type="button" className="absolute bottom-0 left-0 top-0 w-1/3" onClick={prev} aria-label="Oldingi" />
      <button type="button" className="absolute bottom-0 right-0 top-0 w-1/3" onClick={next} aria-label="Keyingi" />

      {isOwn && (
        <div className="absolute bottom-0 left-0 right-0 z-10">
          <button
            type="button"
            onClick={() => { setShowViewers(true); setPaused(true) }}
            className="flex w-full items-center justify-center gap-2 bg-gradient-to-t from-black/80 to-transparent py-6 text-sm font-semibold text-white"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            {viewers.length} ko'rgan
          </button>
        </div>
      )}

      {showViewers && (
        <div className="absolute inset-0 z-20 flex items-end bg-black/50" onClick={() => { setShowViewers(false); setPaused(false) }}>
          <div className="max-h-[50vh] w-full overflow-y-auto rounded-t-2xl bg-white p-4" onClick={(e) => e.stopPropagation()}>
            <h3 className="mb-4 text-center font-semibold">Kimlar ko'rgan</h3>
            {viewers.length === 0 ? (
              <p className="py-4 text-center text-sm text-gray-500">Hali hech kim ko'rmagan</p>
            ) : (
              viewers.map((v) => (
                <div key={v.userId} className="flex items-center gap-3 py-2">
                  <UserAvatar src={v.avatar} username={v.username} size={40} />
                  <span className="text-sm font-semibold">{v.username}</span>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  )
}
