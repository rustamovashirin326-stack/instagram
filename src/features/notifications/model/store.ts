import { useSyncExternalStore } from 'react'

import { normalizeUserId } from '@/shared/lib/userId'

import type { Notification, NotificationType } from './types'



const KEY = 'notifications'

const MIGRATE_KEY = 'notifications_migrated_v2'



let listeners = new Set<() => void>()

const notify = () => listeners.forEach((l) => l())



const subscribe = (listener: () => void) => {

  listeners.add(listener)

  return () => listeners.delete(listener)

}



const readAll = (): Notification[] => {

  try {

    const raw = localStorage.getItem(KEY)

    return raw ? (JSON.parse(raw) as Notification[]) : []

  } catch {

    return []

  }

}



const writeAll = (items: Notification[]) => {

  localStorage.setItem(KEY, JSON.stringify(items))

  notify()

}



const migrateIfNeeded = () => {

  if (localStorage.getItem(MIGRATE_KEY)) return

  writeAll(readAll().filter((n) => n.toUserId))

  localStorage.removeItem('notifications_seeded')

  localStorage.setItem(MIGRATE_KEY, '1')

}



export const notificationStore = {

  getForUser(userId: string): Notification[] {

    migrateIfNeeded()

    const uid = normalizeUserId(userId)

    return readAll()

      .filter((n) => normalizeUserId(n.toUserId) === uid)

      .sort((a, b) => b.createdAt - a.createdAt)

  },



  getUnreadCount(userId: string) {

    return notificationStore.getForUser(userId).filter((n) => !n.read).length

  },



  push(data: Omit<Notification, 'id' | 'createdAt' | 'read'> & { read?: boolean }) {

    const item: Notification = {

      ...data,

      toUserId: normalizeUserId(data.toUserId),

      id: `n-${Date.now()}`,

      createdAt: Date.now(),

      read: data.read ?? false,

    }

    writeAll([item, ...readAll()])

    return item

  },



  markRead(id: string) {

    writeAll(readAll().map((n) => (n.id === id ? { ...n, read: true } : n)))

  },



  markAllRead(userId: string) {

    const uid = normalizeUserId(userId)

    writeAll(

      readAll().map((n) =>

        normalizeUserId(n.toUserId) === uid ? { ...n, read: true } : n,

      ),

    )

  },

}



export const notifyAction = (params: {

  toUserId: string

  type: NotificationType

  fromUserId: string

  fromUsername: string

  fromAvatar?: string

  postId?: string

  storyId?: string

  postPreview?: string

  text: string

}) => {

  if (!params.toUserId || !params.fromUserId) return

  if (normalizeUserId(params.toUserId) === normalizeUserId(params.fromUserId)) return



  notificationStore.push({

    toUserId: params.toUserId,

    type: params.type,

    fromUserId: params.fromUserId,

    fromUsername: params.fromUsername,

    fromAvatar: params.fromAvatar,

    postId: params.postId,

    storyId: params.storyId,

    postPreview: params.postPreview,

    text: params.text,

  })

}



const useNotifVersion = () =>

  useSyncExternalStore(subscribe, () => localStorage.getItem(KEY) ?? '[]', () => '[]')



export const useNotifications = (userId?: string) => {

  useNotifVersion()

  return userId ? notificationStore.getForUser(userId) : []

}



export const useUnreadNotificationsCount = (userId?: string) => {

  useNotifVersion()

  return userId ? notificationStore.getUnreadCount(userId) : 0

}


