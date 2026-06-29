import { API_URL } from '@/shared/config/env'

const API_ORIGIN = API_URL.replace(/\/api\/?$/, '')

export const resolveMediaUrl = (url?: string) => {
  if (!url) return undefined
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('data:')) {
    return url
  }
  return `${API_ORIGIN}${url.startsWith('/') ? url : `/${url}`}`
}
