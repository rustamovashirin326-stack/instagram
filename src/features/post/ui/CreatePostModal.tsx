import { useRef, useState } from 'react'
import { useCurrentUser } from '@/features/auth/model/store'
import { resolveMediaUrl } from '@/shared/lib/media'
import { UserAvatar } from '@/entities/user'
import { fileToDataUrl, formatTimeAgo, userPostsStore } from '../model/store'

interface CreatePostModalProps {
  open: boolean
  onClose: () => void
}

export const CreatePostModal = ({ open, onClose }: CreatePostModalProps) => {
  const { data: me } = useCurrentUser()
  const fileRef = useRef<HTMLInputElement>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [caption, setCaption] = useState('')
  const [loading, setLoading] = useState(false)

  if (!open) return null

  const reset = () => {
    setPreview(null)
    setCaption('')
    setLoading(false)
  }

  const handleClose = () => {
    reset()
    onClose()
  }

  const handleFile = async (file: File) => {
    if (!file.type.startsWith('image/')) return
    setPreview(await fileToDataUrl(file))
  }

  const onSubmit = async () => {
    if (!preview || !me) return
    setLoading(true)

    const now = Date.now()
    const postId = `post-${now}`
    userPostsStore.add({
      id: postId,
      userId: me._id,
      username: me.username,
      avatar: resolveMediaUrl(me.avatar),
      timeAgo: formatTimeAgo(now),
      imageUrl: preview,
      imageAlt: caption || 'Post',
      likes: 0,
      comments: 0,
      caption: caption.trim() || 'Yangi post 📸',
      createdAt: now,
    })

    handleClose()
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/65 p-4"
      onClick={handleClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-[855px] flex-col overflow-hidden rounded-xl bg-white shadow-2xl md:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex min-h-[280px] flex-1 items-center justify-center bg-black md:min-h-[400px] md:max-w-[55%]"
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault()
            const file = e.dataTransfer.files?.[0]
            if (file) void handleFile(file)
          }}
        >
          {preview ? (
            <img src={preview} alt="Preview" className="max-h-[70vh] w-full object-contain md:max-h-[600px]" />
          ) : (
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="flex flex-col items-center gap-4 p-8 text-white hover:opacity-80"
            >
              <svg className="h-16 w-16" fill="none" stroke="currentColor" strokeWidth={1} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="text-xl font-light">Fotosuratlarni bu yerga torting</span>
              <span className="rounded-lg bg-[#0095f6] px-4 py-2 text-sm font-semibold">Kompyuterdan tanlash</span>
            </button>
          )}
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => {
            const file = e.target.files?.[0]
            if (file) void handleFile(file)
          }} />
        </div>

        <div className="flex w-full flex-col border-t border-gray-200 md:w-[45%] md:border-l md:border-t-0">
          <div className="flex items-center justify-between border-b border-gray-200 px-4 py-3">
            <h2 className="text-base font-semibold">Yangi post yaratish</h2>
            <button type="button" onClick={handleClose} className="text-2xl text-gray-500 hover:text-gray-800">×</button>
          </div>

          {me && (
            <div className="flex items-center gap-3 border-b border-gray-200 px-4 py-3">
              <UserAvatar src={resolveMediaUrl(me.avatar)} username={me.username} size={32} />
              <span className="text-sm font-semibold">{me.username}</span>
            </div>
          )}

          <textarea
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="Izoh yozing..."
            className="min-h-[120px] flex-1 resize-none px-4 py-3 text-sm outline-none placeholder:text-gray-400"
            maxLength={2200}
          />

          <div className="flex items-center justify-between border-t border-gray-200 px-4 py-3">
            {preview ? (
              <button type="button" onClick={() => fileRef.current?.click()} className="text-sm font-semibold text-[#0095f6]">
                Boshqa rasm
              </button>
            ) : <span />}
            <button
              type="button"
              disabled={!preview || loading || !me}
              onClick={() => void onSubmit()}
              className="rounded-lg bg-[#0095f6] px-5 py-1.5 text-sm font-semibold text-white hover:bg-[#1877f2] disabled:bg-[#4cb5f9]/60"
            >
              {loading ? 'Yuklanmoqda...' : 'Ulashish'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
