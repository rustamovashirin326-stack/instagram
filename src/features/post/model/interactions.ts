import { useSyncExternalStore } from 'react'
import { normalizeUserId } from '@/shared/lib/userId'

export interface CommentData {
  id: string
  postId: string
  userId: string
  username: string
  avatar?: string
  text: string
  createdAt: number
}

const LIKES_KEY = 'post_likes'
const SAVES_KEY = 'post_saves'
const COMMENTS_KEY = 'post_comments'

let listeners = new Set<() => void>()
const notify = () => listeners.forEach((l) => l())

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

const readJson = <T>(key: string, fallback: T): T => {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

const writeJson = (key: string, data: unknown) => {
  localStorage.setItem(key, JSON.stringify(data))
  notify()
}

const useSocialVersion = () =>
  useSyncExternalStore(
    subscribe,
    () => localStorage.getItem('social_version') ?? '0',
    () => '0',
  )

export const socialStore = {
  isLiked(postId: string, userId: string) {
    const likes = readJson<Record<string, string[]>>(LIKES_KEY, {})
    return likes[postId]?.includes(normalizeUserId(userId)) ?? false
  },

  toggleLike(postId: string, userId: string) {
    const likes = readJson<Record<string, string[]>>(LIKES_KEY, {})
    const uid = normalizeUserId(userId)
    const list = likes[postId] ?? []
    likes[postId] = list.includes(uid)
      ? list.filter((id) => id !== uid)
      : [...list, uid]
    writeJson(LIKES_KEY, likes)
    return likes[postId].includes(uid)
  },

  getLikeCount(postId: string, base = 0) {
    const likes = readJson<Record<string, string[]>>(LIKES_KEY, {})
    return base + (likes[postId]?.length ?? 0)
  },

  isSaved(postId: string, userId: string) {
    const saves = readJson<Record<string, string[]>>(SAVES_KEY, {})
    return saves[postId]?.includes(normalizeUserId(userId)) ?? false
  },

  toggleSave(postId: string, userId: string) {
    const saves = readJson<Record<string, string[]>>(SAVES_KEY, {})
    const uid = normalizeUserId(userId)
    const list = saves[postId] ?? []
    saves[postId] = list.includes(uid)
      ? list.filter((id) => id !== uid)
      : [...list, uid]
    writeJson(SAVES_KEY, saves)
    return saves[postId].includes(uid)
  },

  getComments(postId: string): CommentData[] {
    const all = readJson<Record<string, CommentData[]>>(COMMENTS_KEY, {})
    return (all[postId] ?? []).sort((a, b) => a.createdAt - b.createdAt)
  },

  addComment(comment: CommentData) {
    const all = readJson<Record<string, CommentData[]>>(COMMENTS_KEY, {})
    all[comment.postId] = [...(all[comment.postId] ?? []), comment]
    writeJson(COMMENTS_KEY, all)
  },

  removePostData(postId: string) {
    const likes = readJson<Record<string, string[]>>(LIKES_KEY, {})
    const saves = readJson<Record<string, string[]>>(SAVES_KEY, {})
    const comments = readJson<Record<string, CommentData[]>>(COMMENTS_KEY, {})
    delete likes[postId]
    delete saves[postId]
    delete comments[postId]
    localStorage.setItem(LIKES_KEY, JSON.stringify(likes))
    localStorage.setItem(SAVES_KEY, JSON.stringify(saves))
    localStorage.setItem(COMMENTS_KEY, JSON.stringify(comments))
    notify()
  },
}

export const usePostLiked = (postId: string, userId?: string) => {
  useSocialVersion()
  return userId ? socialStore.isLiked(postId, userId) : false
}

export const usePostSaved = (postId: string, userId?: string) => {
  useSocialVersion()
  return userId ? socialStore.isSaved(postId, userId) : false
}

export const usePostComments = (postId: string) => {
  useSocialVersion()
  return socialStore.getComments(postId)
}

export const usePostLikeCount = (postId: string, base = 0) => {
  useSocialVersion()
  return socialStore.getLikeCount(postId, base)
}
