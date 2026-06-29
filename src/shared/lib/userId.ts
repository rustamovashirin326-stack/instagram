/** API dan kelgan id ni xavfsiz stringga aylantiradi */

export const normalizeUserId = (item: unknown): string => {
  if (item == null) return ''
  if (typeof item === 'string') return item
  if (typeof item === 'number') return String(item)

  if (typeof item === 'object') {
    const obj = item as Record<string, unknown>
    if (obj._id != null) return normalizeUserId(obj._id)
    if (obj.id != null) return normalizeUserId(obj.id)
  }

  return String(item)
}

export const normalizeUserIds = (items: unknown[] | undefined): string[] => {
  if (!items?.length) return []
  return [...new Set(items.map(normalizeUserId).filter(Boolean))]
}

export const shortIdLabel = (id: string) => {
  const safe = String(id)
  return safe.length >= 4 ? safe.slice(-4) : safe || 'unk'
}
