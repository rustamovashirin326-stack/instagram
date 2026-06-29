import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCurrentUser, useUpdateProfile, useUploadAvatar } from '@/features/auth/model/store'
import { UserAvatar } from '@/entities/user'
import { resolveMediaUrl } from '@/shared/lib/media'
import { session } from '@/shared/lib/session'
import { PATHS } from '@/shared/config/routes'

export default function SettingsPage() {
  const navigate = useNavigate()
  const fileRef = useRef<HTMLInputElement>(null)
  const { data: user, isLoading } = useCurrentUser()
  const { mutate: updateProfile, isPending: saving, error: saveError, isSuccess } = useUpdateProfile()
  const { mutate: uploadAvatar, isPending: uploading } = useUploadAvatar()

  const [form, setForm] = useState({
    fullName: '',
    bio: '',
    website: '',
    gender: '' as '' | 'male' | 'female' | 'other',
  })

  useEffect(() => {
    if (!user) return
    setForm({
      fullName: user.fullName ?? '',
      bio: user.bio ?? '',
      website: user.website ?? '',
      gender: user.gender ?? '',
    })
  }, [user])

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    updateProfile({
      fullName: form.fullName.trim(),
      bio: form.bio.trim(),
      website: form.website.trim(),
      gender: form.gender || undefined,
    })
  }

  const onAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) uploadAvatar(file)
    e.target.value = ''
  }

  const logout = () => {
    session.removeToken()
    navigate(PATHS.LOGIN, { replace: true })
  }

  if (isLoading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-gray-300 border-t-gray-800" />
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-[600px] py-8 px-4">
      <h1 className="mb-8 text-xl font-semibold">Profilni tahrirlash</h1>

      <form onSubmit={onSubmit} className="space-y-6">
        {/* Avatar */}
        <div className="flex items-center gap-8">
          <UserAvatar
            src={resolveMediaUrl(user?.avatar)}
            username={user?.username ?? 'user'}
            size={56}
          />
          <div>
            <p className="text-xl font-light">{user?.username}</p>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              disabled={uploading}
              className="mt-1 text-sm font-semibold text-[#0095f6] hover:text-[#1877f2] disabled:opacity-50"
            >
              {uploading ? 'Yuklanmoqda...' : 'Profil rasmini o\'zgartirish'}
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={onAvatarChange}
            />
          </div>
        </div>

        {/* Maydonlar */}
        <label className="flex items-center gap-8 border-b border-gray-200 py-3">
          <span className="w-28 shrink-0 text-right text-sm font-semibold">Ism</span>
          <input
            value={form.fullName}
            onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
            className="flex-1 border-0 bg-transparent text-sm outline-none"
          />
        </label>

        <label className="flex items-center gap-8 border-b border-gray-200 py-3">
          <span className="w-28 shrink-0 text-right text-sm font-semibold">Foydalanuvchi nomi</span>
          <span className="flex-1 text-sm text-gray-500">{user?.username}</span>
        </label>

        <label className="flex items-start gap-8 border-b border-gray-200 py-3">
          <span className="w-28 shrink-0 pt-1 text-right text-sm font-semibold">Bio</span>
          <textarea
            value={form.bio}
            onChange={(e) => setForm((p) => ({ ...p, bio: e.target.value }))}
            rows={3}
            className="flex-1 resize-none border-0 bg-transparent text-sm outline-none"
            placeholder="O'zingiz haqingizda yozing"
          />
        </label>

        <label className="flex items-center gap-8 border-b border-gray-200 py-3">
          <span className="w-28 shrink-0 text-right text-sm font-semibold">Veb-sayt</span>
          <input
            value={form.website}
            onChange={(e) => setForm((p) => ({ ...p, website: e.target.value }))}
            placeholder="https://"
            className="flex-1 border-0 bg-transparent text-sm outline-none"
          />
        </label>

        <label className="flex items-center gap-8 border-b border-gray-200 py-3">
          <span className="w-28 shrink-0 text-right text-sm font-semibold">Email</span>
          <span className="flex-1 text-sm text-gray-500">{user?.email}</span>
        </label>

        <label className="flex items-center gap-8 border-b border-gray-200 py-3">
          <span className="w-28 shrink-0 text-right text-sm font-semibold">Jins</span>
          <select
            value={form.gender}
            onChange={(e) =>
              setForm((p) => ({
                ...p,
                gender: e.target.value as '' | 'male' | 'female' | 'other',
              }))
            }
            className="flex-1 border-0 bg-transparent text-sm outline-none"
          >
            <option value="">Ko'rsatilmasin</option>
            <option value="male">Erkak</option>
            <option value="female">Ayol</option>
            <option value="other">Boshqa</option>
          </select>
        </label>

        {saveError && (
          <p className="text-center text-sm text-red-500">{saveError.message}</p>
        )}
        {isSuccess && (
          <p className="text-center text-sm text-green-600">Profil saqlandi!</p>
        )}

        <div className="flex items-center gap-4 pt-2">
          <button
            type="submit"
            disabled={saving}
            className="rounded-lg bg-[#0095f6] px-4 py-1.5 text-sm font-semibold text-white hover:bg-[#1877f2] disabled:opacity-50"
          >
            {saving ? 'Saqlanmoqda...' : 'Yuborish'}
          </button>
          <button
            type="button"
            onClick={logout}
            className="rounded-lg border border-red-300 px-4 py-1.5 text-sm font-semibold text-red-500 hover:bg-red-50"
          >
            Chiqish
          </button>
        </div>
      </form>
    </div>
  )
}
