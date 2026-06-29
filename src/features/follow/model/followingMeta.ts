import { shortIdLabel, normalizeUserId, normalizeUserIds } from '@/shared/lib/userId'

export interface UserMeta {
  id: string
  username: string
  avatar?: string
  fullName?: string
}

const STORAGE_KEY = 'following_meta'

const read = (): Record<string, UserMeta> => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as Record<string, UserMeta>) : {}
  } catch {
    return {}
  }
}

const write = (data: Record<string, UserMeta>) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

export const followingMeta = {
  save(user: UserMeta) {
    const id = normalizeUserId(user.id)
    if (!id) return
    const data = read()
    data[id] = { ...user, id }
    write(data)
  },

  saveMany(users: UserMeta[]) {
    const data = read()
    users.forEach((u) => {
      const id = normalizeUserId(u.id)
      if (!id) return
      data[id] = { ...u, id }
    })
    write(data)
  },

  get(id: unknown) {
    return read()[normalizeUserId(id)]
  },

  resolve(ids: unknown[]): UserMeta[] {
    const data = read()

    return normalizeUserIds(ids).map((id) =>
      data[id] ?? {
        id,
        username: `user_${shortIdLabel(id)}`,
      },
    )
  },
}
