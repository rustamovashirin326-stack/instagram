import { UserAvatar } from '@/entities/user'
import { useCurrentUser } from '@/features/auth/model/store'
import { formatTimeAgo } from '@/features/post/model/store'
import { resolveMediaUrl } from '@/shared/lib/media'
import {
  notificationStore,
  useNotifications,
  useUnreadNotificationsCount,
} from '../model/store'
import type { Notification } from '../model/types'

interface NotificationsPanelProps {
  open: boolean
  onClose: () => void
}

export const NotificationsPanel = ({ open, onClose }: NotificationsPanelProps) => {
  const { data: me } = useCurrentUser()
  const notifications = useNotifications(me?._id)
  const unread = useUnreadNotificationsCount(me?._id)

  if (!open || !me) return null

  return (
    <div className="fixed inset-0 z-[105]" onClick={onClose}>
      <div
        className="absolute left-3 right-3 top-16 mx-auto max-w-[360px] overflow-hidden rounded-xl border border-gray-200 bg-white shadow-2xl sm:left-[72px] sm:right-auto xl:left-[244px]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-gray-200 px-4 py-3">
          <h2 className="text-base font-semibold">Bildirishnomalar</h2>
          {unread > 0 && (
            <button
              type="button"
              onClick={() => notificationStore.markAllRead(me._id)}
              className="text-xs font-semibold text-[#0095f6] hover:text-[#1877f2]"
            >
              Hammasini o'qilgan deb belgilash
            </button>
          )}
        </div>

        <div className="max-h-[400px] overflow-y-auto">
          {notifications.length === 0 ? (
            <p className="py-12 text-center text-sm text-gray-500">
              Bildirishnomalar yo'q
            </p>
          ) : (
            notifications.map((n) => (
              <NotificationRow key={n.id} notification={n} />
            ))
          )}
        </div>
      </div>
    </div>
  )
}

const NotificationRow = ({ notification: n }: { notification: Notification }) => {
  const icon = {
    follow: '👤',
    like: '❤️',
    comment: '💬',
    message: '✉️',
    story_like: '❤️',
  }[n.type]

  return (
    <button
      type="button"
      onClick={() => notificationStore.markRead(n.id)}
      className={`flex w-full items-start gap-3 px-4 py-3 text-left hover:bg-gray-50 ${!n.read ? 'bg-blue-50/50' : ''}`}
    >
      <div className="relative shrink-0">
        <UserAvatar
          src={resolveMediaUrl(n.fromAvatar)}
          username={n.fromUsername}
          size={44}
        />
        <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-white text-xs shadow">
          {icon}
        </span>
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm">
          <span className="font-semibold">{n.fromUsername}</span>{' '}
          <span className="text-gray-700">{n.text}</span>
        </p>
        <p className="mt-0.5 text-xs text-gray-400">{formatTimeAgo(n.createdAt)}</p>
      </div>
      {!n.read && (
        <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#0095f6]" />
      )}
    </button>
  )
}
