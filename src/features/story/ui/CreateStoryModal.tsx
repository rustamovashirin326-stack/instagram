import { useRef, useState } from 'react'
import { useCurrentUser } from '@/features/auth/model/store'
import { resolveMediaUrl } from '@/shared/lib/media'
import { fileToDataUrl } from '@/features/post/model/store'
import { storyStore } from '../model/store'

interface CreateStoryModalProps {
  open: boolean
  onClose: () => void
}

export const CreateStoryModal = ({ open, onClose }: CreateStoryModalProps) => {
  const { data: me } = useCurrentUser()
  const fileRef = useRef<HTMLInputElement>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  if (!open) return null

  const handleClose = () => {
    setPreview(null)
    setLoading(false)
    onClose()
  }

  const handleFile = async (file: File) => {
    if (!file.type.startsWith('image/')) return
    setPreview(await fileToDataUrl(file))
  }

  const submit = () => {
    if (!preview || !me) return
    setLoading(true)
    storyStore.add({
      userId: me._id,
      username: me.username,
      avatar: resolveMediaUrl(me.avatar),
      imageUrl: preview,
      createdAt: Date.now(),
    })
    handleClose()
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4" onClick={handleClose}>
      <div className="w-full max-w-sm rounded-2xl bg-white p-4" onClick={(e) => e.stopPropagation()}>
        <h2 className="mb-4 text-center text-base font-semibold">Hikoya yaratish</h2>

        {preview ? (
          <img src={preview} alt="Story" className="mb-4 aspect-[9/16] w-full rounded-xl object-cover" />
        ) : (
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="mb-4 flex aspect-[9/16] w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 text-gray-500 hover:border-[#0095f6] hover:text-[#0095f6]"
          >
            <svg className="mb-2 h-10 w-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Rasm tanlang
          </button>
        )}

        <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => {
          const file = e.target.files?.[0]
          if (file) void handleFile(file)
        }} />

        <div className="flex gap-2">
          <button type="button" onClick={handleClose} className="flex-1 rounded-lg border border-gray-300 py-2 text-sm font-semibold">
            Bekor
          </button>
          <button
            type="button"
            disabled={!preview || loading}
            onClick={submit}
            className="flex-1 rounded-lg bg-[#0095f6] py-2 text-sm font-semibold text-white disabled:opacity-50"
          >
            Ulashish
          </button>
        </div>

        <p className="mt-3 text-center text-xs text-gray-500">
          Faqat o'zaro obuna bo'lganlar ko'ra oladi • 24 soat
        </p>
      </div>
    </div>
  )
}
