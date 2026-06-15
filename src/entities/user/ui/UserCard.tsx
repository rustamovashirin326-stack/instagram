// entities/user/ui/UserCard.tsx
// Bitta foydalanuvchi qatori — avatar + username + fullName

import { UserAvatar } from './UserAvatar'
import type { User } from '../model/types'

interface UserCardProps {
  user: User
  onClick?: () => void
}

export const UserCard = ({ user, onClick }: UserCardProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center gap-3 px-4 py-2 text-left transition hover:bg-gray-50"
    >
      <UserAvatar src={user.avatar} username={user.username} />
      <span className="min-w-0">
        <span className="block truncate text-sm font-semibold text-gray-900">
          {user.username}
        </span>
        <span className="block truncate text-xs text-gray-400">{user.fullName}</span>
      </span>
    </button>
  )
}
