export type NotificationType = 'follow' | 'like' | 'comment' | 'message' | 'story_like'

export interface Notification {
  id: string
  toUserId: string
  type: NotificationType
  fromUserId: string
  fromUsername: string
  fromAvatar?: string
  postId?: string
  storyId?: string
  postPreview?: string
  text: string
  createdAt: number
  read: boolean
}
