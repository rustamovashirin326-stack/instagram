// shared/hooks/useDebounce.ts
// Qiymatni berilgan vaqtga kechiktirib qaytaradi — qidiruvda ortiqcha so'rovlarni kamaytiradi

import { useEffect, useState } from 'react'

export function useDebounce<T>(value: T, delay = 400): T {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(id)
  }, [value, delay])

  return debounced
}
