import type { ReactNode } from 'react'

interface AuthCardProps {
  children: ReactNode
  className?: string
  variant?: 'bordered' | 'plain'
}

export const AuthCard = ({ children, className = '', variant = 'bordered' }: AuthCardProps) => {
  const base =
    variant === 'bordered'
      ? 'border border-gray-300 bg-white px-9 py-10'
      : 'bg-white'

  return <div className={`${base} ${className}`}>{children}</div>
}
