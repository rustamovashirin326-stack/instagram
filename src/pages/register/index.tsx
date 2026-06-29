import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { PATHS } from '@/shared/config/routes'
import { useRegister } from '@/features/auth'
import { AuthButton } from '@/widgets/auth-layout/ui/AuthButton'
import { AuthInput } from '@/widgets/auth-layout/ui/AuthInput'
import { MetaLogo } from '@/widgets/auth-layout/ui/MetaLogo'

export default function RegisterPage() {
  const navigate = useNavigate()
  const { mutate: register, isPending, error } = useRegister()
  const [form, setForm] = useState({
    email: '',
    fullName: '',
    username: '',
    password: '',
  })

  const onChange =
    (key: keyof typeof form) => (e: { target: { value: string } }) =>
      setForm((prev) => ({ ...prev, [key]: e.target.value }))

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    register(form, {
      onSuccess: () => navigate(PATHS.FEED, { replace: true }),
    })
  }

  const isValid =
    form.email.includes('@') &&
    form.fullName.trim().length > 0 &&
    form.username.trim().length > 0 &&
    form.password.length >= 6

  return (
    <div>
      <div className="mb-6 flex items-center">
        <Link
          to={PATHS.LOGIN}
          className="flex h-8 w-8 items-center justify-center rounded-full text-xl text-gray-600 hover:bg-gray-100"
          aria-label="Orqaga"
        >
          ‹
        </Link>
        <div className="flex flex-1 justify-center">
          <MetaLogo />
        </div>
        <div className="w-8" />
      </div>

      <h1 className="mb-1 text-center text-xl font-semibold text-gray-900">
        Instagram'da ro'yxatdan o'ting
      </h1>
      <p className="mb-6 text-center text-sm text-gray-500">
        Do'stlaringizning surat va videolarini ko'rish uchun ro'yxatdan o'ting.
      </p>

      <form onSubmit={onSubmit} className="space-y-3">
        <div>
          <AuthInput
            label="Mobil telefon yoki elektron pochta"
            type="email"
            placeholder="Telefon raqami yoki email"
            value={form.email}
            onChange={onChange('email')}
            autoComplete="email"
          />
          <p className="mt-1.5 text-xs text-gray-500">
            Siz bizdan xabarlar olishingiz mumkin.{' '}
            <a href="#" className="text-[#00376b] hover:underline">Batafsil</a>
          </p>
        </div>

        <AuthInput
          label="Parol"
          type="password"
          placeholder="Parol"
          value={form.password}
          onChange={onChange('password')}
          autoComplete="new-password"
        />

        <div>
          <label className="mb-1.5 flex items-center gap-1 text-sm font-semibold text-gray-900">
            Tug'ilgan sana
            <span className="flex h-4 w-4 items-center justify-center rounded-full border border-gray-400 text-[10px] font-normal text-gray-500">
              ?
            </span>
          </label>
          <div className="flex gap-2">
            <select className="auth-input flex-1 rounded-lg border border-gray-300 bg-white px-2 py-2.5 text-sm text-gray-600 outline-none focus:border-gray-500">
              <option value="">Kun</option>
              {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
                <option key={day} value={day}>{day}</option>
              ))}
            </select>
            <select className="auth-input flex-1 rounded-lg border border-gray-300 bg-white px-2 py-2.5 text-sm text-gray-600 outline-none focus:border-gray-500">
              <option value="">Oy</option>
              {['Yan', 'Fev', 'Mar', 'Apr', 'May', 'Iyn', 'Iyl', 'Avg', 'Sen', 'Okt', 'Noy', 'Dek'].map((month) => (
                <option key={month} value={month}>{month}</option>
              ))}
            </select>
            <select className="auth-input flex-1 rounded-lg border border-gray-300 bg-white px-2 py-2.5 text-sm text-gray-600 outline-none focus:border-gray-500">
              <option value="">Yil</option>
              {Array.from({ length: 100 }, (_, i) => 2026 - i).map((year) => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>
        </div>

        <AuthInput
          label="Ism"
          type="text"
          placeholder="Ism va familiya"
          value={form.fullName}
          onChange={onChange('fullName')}
          autoComplete="name"
        />

        <AuthInput
          label="Foydalanuvchi nomi"
          type="text"
          placeholder="Foydalanuvchi nomi"
          value={form.username}
          onChange={onChange('username')}
          autoComplete="username"
        />

        <p className="text-xs leading-relaxed text-gray-500">
          "Yuborish" tugmasini bosish orqali siz{' '}
          <a href="#" className="text-[#00376b] hover:underline">Foydalanish shartlari</a>,{' '}
          <a href="#" className="text-[#00376b] hover:underline">Maxfiylik siyosati</a> va{' '}
          <a href="#" className="text-[#00376b] hover:underline">Cookie siyosati</a>ni qabul qilasiz.
        </p>

        {error && (
          <p className="text-center text-xs text-red-500">{error.message}</p>
        )}

        <AuthButton disabled={!isValid} loading={isPending}>
          Yuborish
        </AuthButton>
      </form>

      <Link
        to={PATHS.LOGIN}
        className="mt-3 flex w-full items-center justify-center rounded-lg border border-gray-300 py-2 text-sm font-semibold text-gray-900 transition hover:bg-gray-50"
      >
        Menda allaqachon akkaunt bor
      </Link>
    </div>
  )
}
