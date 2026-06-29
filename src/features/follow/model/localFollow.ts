import { useSyncExternalStore } from 'react'

const STORAGE_KEY = 'local_following'

let listeners = new Set<() => void>()
let cachedRaw = '[]'
let cachedSnapshot: readonly string[] = []

const notify = () => listeners.forEach((l) => l())

const getSnapshot = (): readonly string[] => {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY) ?? '[]'
    if (raw !== cachedRaw) {
      cachedRaw = raw
      cachedSnapshot = JSON.parse(raw) as string[]
    }
    return cachedSnapshot
  } catch {
    return cachedSnapshot
  }
}

const write = (ids: string[]) => {
  cachedRaw = JSON.stringify(ids)
  cachedSnapshot = ids
  sessionStorage.setItem(STORAGE_KEY, cachedRaw)
  notify()
}

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export const localFollow = {
  isFollowing(userId: string) {
    return getSnapshot().includes(userId)
  },

  toggle(userId: string, following: boolean) {
    const ids = new Set(getSnapshot())
    if (following) ids.add(userId)
    else ids.delete(userId)
    write([...ids])
  },

  getAll(): string[] {
    return [...getSnapshot()]
  },
}

export const useLocalFollowingIds = () =>
  useSyncExternalStore(subscribe, getSnapshot, () => [] as readonly string[])

export const isLocalUserId = (userId: string) =>
  userId.startsWith('u') || userId.startsWith('s')
