// pages/login — Instagram uslubidagi kirish sahifasi.

import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button, Input } from '@/shared/ui'
import { PATHS } from '@/shared/config/routes'
import { useLogin } from '@/features/auth'

export default function LoginPage() {
  const navigate = useNavigate()
  const { mutate: login, isPending, error } = useLogin()
  const [form, setForm] = useState({ identifier: '', password: '' })

  const onChange =
    (key: 'identifier' | 'password') => (e: { target: { value: string } }) =>
      setForm((prev) => ({ ...prev, [key]: e.target.value }))

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    login(form, {
      onSuccess: () => navigate(PATHS.FEED, { replace: true }),
    })
  }

  const isValid = form.identifier.trim() && form.password.length >= 6

  return (
    <div className="space-y-3">
      <div className="rounded border border-gray-200 bg-white px-10 py-8">
        <h1 className="mb-6 text-center font-serif text-4xl italic tracking-tight">
          Instagram
        </h1>

        <form onSubmit={onSubmit} className="space-y-2">
          <Input
            type="text"
            placeholder="Foydalanuvchi nomi yoki email"
            value={form.identifier}
            onChange={onChange('identifier')}
            autoComplete="username"
          />
          <Input
            type="password"
            placeholder="Parol"
            value={form.password}
            onChange={onChange('password')}
            autoComplete="current-password"
          />
          {error && (
            <p className="text-center text-xs text-red-500">
              {error.message}
            </p>
          )}
          <Button type="submit" loading={isPending} disabled={!isValid}>
            Kirish
          </Button>
        </form>

        <div className="my-4 flex items-center gap-3">
          <span className="h-px flex-1 bg-gray-200" />
          <span className="text-xs font-semibold text-gray-400">YOKI</span>
          <span className="h-px flex-1 bg-gray-200" />
        </div>

        <button
          type="button"
          className="w-full text-center text-sm font-semibold text-sky-900"
        >
          Parolni unutdingizmi?
        </button>
      </div>

      <div className="rounded border border-gray-200 bg-white py-4 text-center text-sm">
        Akkauntingiz yo'qmi?{' '}
        <Link to={PATHS.REGISTER} className="font-semibold text-sky-500">
          Ro'yxatdan o'tish
        </Link>
      </div>
    </div>
  )
}
