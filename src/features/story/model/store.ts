import { useSyncExternalStore } from 'react'
import { normalizeUserId } from '@/shared/lib/userId'

export interface StoryData {
  id: string
  userId: string
  username: string
  avatar?: string
  imageUrl: string
  createdAt: number
  expiresAt: number
}

export interface StoryViewer {
  userId: string
  username: string
  avatar?: string
  viewedAt: number
}

const STORIES_KEY = 'user_stories'
const VIEWERS_KEY = 'story_viewers'
const LIKES_KEY = 'story_likes'
const STORY_TTL = 24 * 60 * 60 * 1000

let listeners = new Set<() => void>()
let cachedRaw = '[]'
let cachedSnapshot: StoryData[] = []

const notify = () => listeners.forEach((l) => l())

const getActiveStories = (): StoryData[] => {
  try {
    const raw = localStorage.getItem(STORIES_KEY) ?? '[]'
    if (raw !== cachedRaw) {
      cachedRaw = raw
      const all = JSON.parse(raw) as StoryData[]
      const now = Date.now()
      cachedSnapshot = all.filter((s) => s.expiresAt > now)
      if (cachedSnapshot.length !== all.length) {
        localStorage.setItem(STORIES_KEY, JSON.stringify(cachedSnapshot))
        cachedRaw = JSON.stringify(cachedSnapshot)
      }
    }
    return cachedSnapshot
  } catch {
    return cachedSnapshot
  }
}

const writeStories = (stories: StoryData[]) => {
  cachedRaw = JSON.stringify(stories)
  cachedSnapshot = stories
  localStorage.setItem(STORIES_KEY, cachedRaw)
  notify()
}

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

const readViewers = (): Record<string, StoryViewer[]> => {
  try {
    const raw = localStorage.getItem(VIEWERS_KEY)
    return raw ? (JSON.parse(raw) as Record<string, StoryViewer[]>) : {}
  } catch {
    return {}
  }
}

const writeViewers = (data: Record<string, StoryViewer[]>) => {
  localStorage.setItem(VIEWERS_KEY, JSON.stringify(data))
  notify()
}

const readLikes = (): Record<string, string[]> => {
  try {
    const raw = localStorage.getItem(LIKES_KEY)
    return raw ? (JSON.parse(raw) as Record<string, string[]>) : {}
  } catch {
    return {}
  }
}

const writeLikes = (data: Record<string, string[]>) => {
  localStorage.setItem(LIKES_KEY, JSON.stringify(data))
  notify()
}

export const storyStore = {
  getAll: () => getActiveStories(),

  getByUser(userId: string) {
    const uid = normalizeUserId(userId)
    return getActiveStories().filter((s) => normalizeUserId(s.userId) === uid)
  },

  add(story: Omit<StoryData, 'id' | 'expiresAt'> & { id?: string }) {
    const item: StoryData = {
      ...story,
      id: story.id ?? `story-${Date.now()}`,
      expiresAt: Date.now() + STORY_TTL,
    }
    writeStories([item, ...getActiveStories()])
    return item
  },

  recordView(storyId: string, viewer: StoryViewer) {
    const viewers = readViewers()
    const list = viewers[storyId] ?? []
    const uid = normalizeUserId(viewer.userId)
    if (!list.some((v) => normalizeUserId(v.userId) === uid)) {
      viewers[storyId] = [...list, { ...viewer, viewedAt: Date.now() }]
      writeViewers(viewers)
    }
  },

  getViewers(storyId: string): StoryViewer[] {
    return readViewers()[storyId] ?? []
  },

  isLiked(storyId: string, userId: string) {
    const uid = normalizeUserId(userId)
    return readLikes()[storyId]?.includes(uid) ?? false
  },

  toggleLike(storyId: string, userId: string) {
    const likes = readLikes()
    const uid = normalizeUserId(userId)
    const list = likes[storyId] ?? []
    likes[storyId] = list.includes(uid)
      ? list.filter((id) => id !== uid)
      : [...list, uid]
    writeLikes(likes)
    return likes[storyId].includes(uid)
  },

  remove(storyId: string) {
    writeStories(getActiveStories().filter((s) => s.id !== storyId))
    const viewers = readViewers()
    delete viewers[storyId]
    writeViewers(viewers)
    const likes = readLikes()
    delete likes[storyId]
    writeLikes(likes)
  },

  removeAllByUser(userId: string) {
    const uid = normalizeUserId(userId)
    const toRemove = getActiveStories().filter((s) => normalizeUserId(s.userId) === uid)
    writeStories(getActiveStories().filter((s) => normalizeUserId(s.userId) !== uid))
    const viewers = readViewers()
    toRemove.forEach((s) => delete viewers[s.id])
    writeViewers(viewers)
  },
}

export const useStories = () =>
  useSyncExternalStore(subscribe, getActiveStories, () => [] as StoryData[])

export const canViewStory = (
  storyUserId: string,
  meId: string | undefined,
  myFollowing: string[],
  myFollowers: string[],
) => {
  const uid = normalizeUserId(storyUserId)
  if (!meId) return false
  if (normalizeUserId(meId) === uid) return true

  const iFollow = myFollowing.some((id) => normalizeUserId(id) === uid)
  const theyFollowMe = myFollowers.some((id) => normalizeUserId(id) === uid)
  return iFollow && theyFollowMe
}
