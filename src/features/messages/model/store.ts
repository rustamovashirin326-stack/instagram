import { useSyncExternalStore } from 'react'

import { notifyAction } from '@/features/notifications/model/store'

import { normalizeUserId } from '@/shared/lib/userId'

import type { ChatPeer, Conversation, Message, MessageType } from './types'



const CONV_KEY = 'dm_conversations'

const MSG_KEY = 'dm_messages'

const VERSION_KEY = 'dm_version'

const MIGRATE_KEY = 'dm_migrated_v2'



let listeners = new Set<() => void>()

const notify = () => {

  localStorage.setItem(VERSION_KEY, String(Date.now()))

  listeners.forEach((l) => l())

}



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



const convId = (participantId: string) => `conv-${participantId}`



const migrateIfNeeded = () => {

  if (localStorage.getItem(MIGRATE_KEY)) return

  writeJson(CONV_KEY, [])

  writeJson(MSG_KEY, [])

  localStorage.removeItem('dm_seeded')

  localStorage.setItem(MIGRATE_KEY, '1')

}



const getConversations = (): Conversation[] => {

  migrateIfNeeded()

  return readJson<Conversation[]>(CONV_KEY, []).sort(

    (a, b) => b.lastMessageAt - a.lastMessageAt,

  )

}



const getMessages = (conversationId: string): Message[] =>

  readJson<Message[]>(MSG_KEY, [])

    .filter((m) => m.conversationId === conversationId)

    .sort((a, b) => a.createdAt - b.createdAt)



const updateConversation = (conv: Conversation) => {

  const all = getConversations()

  const idx = all.findIndex((c) => c.id === conv.id)

  if (idx >= 0) all[idx] = conv

  else all.unshift(conv)

  writeJson(CONV_KEY, all)

}



const markOutgoingSeen = (messages: Message[], conversationId: string, peerId: string, now: number) => {

  const peerUid = normalizeUserId(peerId)

  return messages.map((m) => {

    if (

      m.conversationId === conversationId &&

      normalizeUserId(m.senderId) !== peerUid &&

      !m.seenAt

    ) {

      return { ...m, seenAt: now }

    }

    return m

  })

}



const markLastOutgoingReplied = (messages: Message[], conversationId: string, peerId: string, now: number) => {

  const peerUid = normalizeUserId(peerId)

  let lastOutgoingIdx = -1

  for (let i = messages.length - 1; i >= 0; i--) {

    const m = messages[i]

    if (m.conversationId === conversationId && normalizeUserId(m.senderId) !== peerUid) {

      lastOutgoingIdx = i

      break

    }

  }

  if (lastOutgoingIdx < 0) return messages

  return messages.map((m, i) =>

    i === lastOutgoingIdx ? { ...m, seenAt: m.seenAt ?? now, repliedAt: now } : m,

  )

}



export const messagesStore = {

  getConversations,

  getMessages,



  getUnreadCount() {

    return getConversations().reduce((sum, c) => sum + c.unreadCount, 0)

  },



  ensureConversation(peer: ChatPeer): Conversation {

    const id = convId(peer.id)

    const existing = getConversations().find((c) => c.id === id)

    if (existing) return existing



    const conv: Conversation = {

      id,

      participantId: peer.id,

      participantUsername: peer.username,

      participantAvatar: peer.avatar,

      lastPreview: '',

      lastMessageAt: Date.now(),

      unreadCount: 0,

    }

    updateConversation(conv)

    return conv

  },



  send(

    conversationId: string,

    sender: { id: string; username: string; avatar?: string },

    payload: { type: MessageType; text?: string; imageUrl?: string },

  ) {

    const msg: Message = {

      id: `m-${Date.now()}`,

      conversationId,

      senderId: sender.id,

      senderUsername: sender.username,

      senderAvatar: sender.avatar,

      type: payload.type,

      text: payload.text,

      imageUrl: payload.imageUrl,

      createdAt: Date.now(),

      read: true,

    }



    const all = readJson<Message[]>(MSG_KEY, [])

    all.push(msg)

    writeJson(MSG_KEY, all)



    const conv = getConversations().find((c) => c.id === conversationId)

    if (conv) {

      updateConversation({

        ...conv,

        lastPreview:

          payload.type === 'image'

            ? 'Rasm yubordi 📷'

            : (payload.text ?? ''),

        lastMessageAt: msg.createdAt,

      })

    }



    return msg

  },



  receive(

    conversationId: string,

    peer: ChatPeer,

    recipientUserId: string,

    payload: { type: MessageType; text?: string; imageUrl?: string },

  ) {

    const now = Date.now()

    let all = readJson<Message[]>(MSG_KEY, [])

    all = markOutgoingSeen(all, conversationId, peer.id, now)

    all = markLastOutgoingReplied(all, conversationId, peer.id, now)



    const msg: Message = {

      id: `m-${now}-in`,

      conversationId,

      senderId: peer.id,

      senderUsername: peer.username,

      senderAvatar: peer.avatar,

      type: payload.type,

      text: payload.text,

      imageUrl: payload.imageUrl,

      createdAt: now,

      read: false,

    }



    all.push(msg)

    writeJson(MSG_KEY, all)



    const conv = getConversations().find((c) => c.id === conversationId)

    if (conv) {

      updateConversation({

        ...conv,

        lastPreview:

          payload.type === 'image'

            ? 'Rasm yubordi 📷'

            : (payload.text ?? ''),

        lastMessageAt: msg.createdAt,

        unreadCount: conv.unreadCount + 1,

      })

    }



    const preview =

      payload.type === 'image'

        ? 'rasm yubordi'

        : `sizga xabar yubordi: «${(payload.text ?? '').slice(0, 40)}»`



    notifyAction({

      toUserId: recipientUserId,

      type: 'message',

      fromUserId: peer.id,

      fromUsername: peer.username,

      fromAvatar: peer.avatar,

      text: preview,

    })



    return msg

  },



  markRead(conversationId: string) {

    const msgs = readJson<Message[]>(MSG_KEY, [])

    const updated = msgs.map((m) =>

      m.conversationId === conversationId && !m.read ? { ...m, read: true } : m,

    )

    writeJson(MSG_KEY, updated)



    const conv = getConversations().find((c) => c.id === conversationId)

    if (conv) updateConversation({ ...conv, unreadCount: 0 })

  },

}



const useMessagesVersion = () =>

  useSyncExternalStore(

    subscribe,

    () => localStorage.getItem(VERSION_KEY) ?? '0',

    () => '0',

  )



export const useConversations = () => {

  useMessagesVersion()

  return messagesStore.getConversations()

}



export const useConversationMessages = (conversationId: string | null) => {

  useMessagesVersion()

  return conversationId ? messagesStore.getMessages(conversationId) : []

}



export const useUnreadMessagesCount = () => {

  useMessagesVersion()

  return messagesStore.getUnreadCount()

}


