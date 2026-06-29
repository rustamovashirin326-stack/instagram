import { useState } from 'react'

const GRADIENTS = [
  'from-violet-500 to-fuchsia-500',
  'from-orange-400 to-pink-500',
  'from-cyan-500 to-blue-500',
  'from-emerald-400 to-teal-500',
  'from-rose-400 to-red-500',
  'from-amber-400 to-orange-500',
]

const getGradient = (username: string) =>
  GRADIENTS[username.charCodeAt(0) % GRADIENTS.length]

interface UserAvatarProps {
  src?: string
  username: string
  size?: number
  className?: string
}

export const UserAvatar = ({ src, username, size = 36, className = '' }: UserAvatarProps) => {
  const [failed, setFailed] = useState(false)
  const style = { width: size, height: size }
  const initial = username.replace(/[^a-zA-Z0-9]/g, '').charAt(0).toUpperCase() || '?'
  const fontSize = size < 40 ? 'text-xs' : size < 60 ? 'text-sm' : 'text-2xl'

  if (src && !failed) {
    return (
      <img
        src={src}
        alt=""
        style={style}
        onError={() => setFailed(true)}
        className={`shrink-0 rounded-full object-cover ${className}`}
      />
    )
  }

  return (
    <div
      style={style}
      className={`flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${getGradient(username)} ${fontSize} font-semibold uppercase text-white ${className}`}
    >
      {initial}
    </div>
  )
}
