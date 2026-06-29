import { useSyncExternalStore } from 'react'
import type { FeedPostData } from '@/pages/feed/model/mock'
import { normalizeUserId } from '@/shared/lib/userId'

const POSTS_KEY = 'user_posts'

let listeners = new Set<() => void>()
let cachedRaw = '[]'
let cachedSnapshot: FeedPostData[] = []

const notify = () => listeners.forEach((l) => l())

const getSnapshot = (): FeedPostData[] => {
  try {
    const raw = localStorage.getItem(POSTS_KEY) ?? '[]'
    if (raw !== cachedRaw) {
      cachedRaw = raw
      cachedSnapshot = JSON.parse(raw) as FeedPostData[]
    }
    return cachedSnapshot
  } catch {
    return cachedSnapshot
  }
}

const write = (posts: FeedPostData[]) => {
  cachedRaw = JSON.stringify(posts)
  cachedSnapshot = posts
  localStorage.setItem(POSTS_KEY, cachedRaw)
  notify()
}

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export const fileToDataUrl = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result as string)
    reader.onerror = reject
    reader.readAsDataURL(file)
  })

export const formatTimeAgo = (createdAt: number) => {
  const diff = Date.now() - createdAt
  const min = Math.floor(diff / 60000)
  if (min < 1) return 'Hozirgina'
  if (min < 60) return `${min} daq.`
  const hours = Math.floor(min / 60)
  if (hours < 24) return `${hours} soat`
  const days = Math.floor(hours / 24)
  if (days < 7) return `${days} kun`
  return `${Math.floor(days / 7)} hafta`
}

export const userPostsStore = {
  getAll: () => getSnapshot(),

  add(post: FeedPostData) {
    write([post, ...getSnapshot()])
  },

  remove(postId: string) {
    write(getSnapshot().filter((p) => p.id !== postId))
  },

  update(postId: string, patch: Partial<FeedPostData>) {
    write(
      getSnapshot().map((p) => (p.id === postId ? { ...p, ...patch } : p)),
    )
  },
}

export const useUserPosts = () =>
  useSyncExternalStore(subscribe, getSnapshot, () => [] as FeedPostData[])

export const isOwnPost = (post: FeedPostData, userId?: string) =>
  !!userId && normalizeUserId(post.userId) === normalizeUserId(userId)
