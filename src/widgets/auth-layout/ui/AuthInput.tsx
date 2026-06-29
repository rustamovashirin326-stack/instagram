import type { InputHTMLAttributes } from 'react'

interface AuthInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
}

export const AuthInput = ({ className = '', label, id, ...props }: AuthInputProps) => {
  const inputId = id ?? props.name

  return (
    <div>
      {label && (
        <label htmlFor={inputId} className="mb-1.5 block text-sm font-semibold text-gray-900">
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={`auth-input w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none placeholder:text-gray-400 focus:border-gray-500 ${className}`}
        {...props}
      />
    </div>
  )
}
