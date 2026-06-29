import type { ButtonHTMLAttributes } from 'react'

interface AuthButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean
  variant?: 'primary' | 'outline'
}

export const AuthButton = ({
  loading,
  disabled,
  children,
  className = '',
  variant = 'primary',
  ...props
}: AuthButtonProps) => {
  const primary =
    'bg-[#0095f6] text-white hover:bg-[#1877f2] active:bg-[#1877f2] disabled:bg-[#4cb5f9]/70'
  const outline =
    'border border-gray-300 bg-white text-gray-900 hover:bg-gray-50 active:bg-gray-100 disabled:opacity-60'

  return (
    <button
      type="submit"
      disabled={disabled || loading}
      className={`mt-3 w-full rounded-lg py-2 text-sm font-semibold transition disabled:cursor-default ${
        variant === 'outline' ? outline : primary
      } ${className}`}
      {...props}
    >
      {loading ? 'Yuklanmoqda...' : children}
    </button>
  )
}
