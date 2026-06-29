export type MessageType = 'text' | 'image'

export interface Message {
  id: string
  conversationId: string
  senderId: string
  senderUsername: string
  senderAvatar?: string
  type: MessageType
  text?: string
  imageUrl?: string
  createdAt: number
  read: boolean
  seenAt?: number
  repliedAt?: number
}

export interface Conversation {
  id: string
  participantId: string
  participantUsername: string
  participantAvatar?: string
  lastPreview: string
  lastMessageAt: number
  unreadCount: number
}

export interface ChatPeer {
  id: string
  username: string
  avatar?: string
}
