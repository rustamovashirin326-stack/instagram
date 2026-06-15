// pages/search — userlarni qidirish sahifasi (Instagram uslubida)

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { userApi, UserCard } from '@/entities/user'
import { buildPath } from '@/shared/config/routes'
import { useDebounce } from '@/shared/hooks/useDebounce'

export default function SearchPage() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const debouncedQuery = useDebounce(query.trim(), 400)

  const { data: users = [], isFetching } = useQuery({
    queryKey: ['users', 'search', debouncedQuery],
    queryFn: () => userApi.search(debouncedQuery),
    enabled: debouncedQuery.length > 0,
  })

  const hasQuery = debouncedQuery.length > 0

  return (
    <div className="mx-auto max-w-[470px] py-6">
      <h2 className="mb-4 text-lg font-semibold">Qidirish</h2>

      {/* SEARCH INPUT */}
      <div className="relative mb-4">
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
          {/* search ikonka */}
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="7" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </span>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Foydalanuvchini qidirish…"
          autoFocus
          className="w-full rounded-lg border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-3 text-sm outline-none transition focus:border-gray-400 focus:bg-white"
        />
      </div>

      {/* NATIJALAR */}
      <div className="rounded-lg border border-gray-200 bg-white">
        {!hasQuery && (
          <p className="px-4 py-8 text-center text-sm text-gray-400">
            Foydalanuvchi nomini yozing
          </p>
        )}

        {hasQuery && isFetching && (
          <p className="px-4 py-8 text-center text-sm text-gray-400">Qidirilmoqda…</p>
        )}

        {hasQuery && !isFetching && users.length === 0 && (
          <p className="px-4 py-8 text-center text-sm text-gray-400">
            Hech narsa topilmadi
          </p>
        )}

        {hasQuery &&
          !isFetching &&
          users.map((user) => (
            <UserCard
              key={user._id}
              user={user}
              onClick={() => navigate(buildPath.profile(user.username))}
            />
          ))}
      </div>
    </div>
  )
}
