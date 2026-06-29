import { useEffect, useRef, useState } from 'react'

import { UserAvatar } from '@/entities/user'

import { useCurrentUser } from '@/features/auth/model/store'

import { fileToDataUrl, formatTimeAgo } from '@/features/post/model/store'

import { resolveMediaUrl } from '@/shared/lib/media'

import {

  messagesStore,

  useConversationMessages,

  useConversations,

} from '../model/store'

import type { ChatPeer, Conversation, Message } from '../model/types'



interface MessagesPanelProps {

  open: boolean

  onClose: () => void

  startPeer?: ChatPeer | null

}



const formatReceipt = (msg: Message) => {

  if (msg.repliedAt) return `Javob berildi · ${formatTimeAgo(msg.repliedAt)}`

  if (msg.seenAt) return `Ko'rdi · ${formatTimeAgo(msg.seenAt)}`

  return formatTimeAgo(msg.createdAt)

}



export const MessagesPanel = ({ open, onClose, startPeer = null }: MessagesPanelProps) => {

  const { data: me } = useCurrentUser()

  const conversations = useConversations()

  const [activeId, setActiveId] = useState<string | null>(null)

  const [text, setText] = useState('')

  const [sending, setSending] = useState(false)

  const [imagePreview, setImagePreview] = useState<string | null>(null)

  const fileRef = useRef<HTMLInputElement>(null)

  const bottomRef = useRef<HTMLDivElement>(null)



  const active = conversations.find((c) => c.id === activeId) ?? null

  const messages = useConversationMessages(activeId)



  useEffect(() => {

    if (!open) {
      setActiveId(null)
      return
    }

    if (startPeer) {
      const conv = messagesStore.ensureConversation({
        id: startPeer.id,
        username: startPeer.username,
        avatar: startPeer.avatar,
      })
      setActiveId(conv.id)
      return
    }

    if (conversations.length && !activeId) {
      setActiveId(conversations[0].id)
    }

  }, [open, startPeer, conversations, activeId])



  useEffect(() => {

    if (activeId) messagesStore.markRead(activeId)

  }, [activeId, messages.length])



  useEffect(() => {

    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })

  }, [messages.length, imagePreview])



  if (!open || !me) return null



  const send = async () => {

    if (!active) return

    setSending(true)



    try {

      if (imagePreview) {

        messagesStore.send(active.id, {

          id: me._id,

          username: me.username,

          avatar: resolveMediaUrl(me.avatar),

        }, { type: 'image', imageUrl: imagePreview })

        setImagePreview(null)

      } else if (text.trim()) {

        messagesStore.send(active.id, {

          id: me._id,

          username: me.username,

          avatar: resolveMediaUrl(me.avatar),

        }, { type: 'text', text: text.trim() })

        setText('')

      }

    } finally {

      setSending(false)

    }

  }



  const onFile = async (file: File) => {

    if (!file.type.startsWith('image/')) return

    setImagePreview(await fileToDataUrl(file))

  }



  return (

    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/65 p-4" onClick={onClose}>

      <div

        className="flex h-[85vh] w-full max-w-[900px] overflow-hidden rounded-xl border border-gray-200 bg-white shadow-2xl"

        onClick={(e) => e.stopPropagation()}

      >

        <div className={`flex w-full flex-col border-r border-gray-200 md:w-[350px] ${active ? 'hidden md:flex' : 'flex'}`}>

          <div className="flex items-center justify-between border-b border-gray-200 px-4 py-4">

            <h2 className="text-base font-semibold">{me.username}</h2>

            <button type="button" onClick={onClose} className="text-xl text-gray-500 md:hidden">×</button>

          </div>

          <div className="flex-1 overflow-y-auto">

            {conversations.length === 0 ? (

              <p className="px-4 py-12 text-center text-sm text-gray-500">

                Hali xabarlar yo'q

              </p>

            ) : (

              conversations.map((conv) => (

                <ConversationRow

                  key={conv.id}

                  conv={conv}

                  active={conv.id === activeId}

                  onClick={() => setActiveId(conv.id)}

                />

              ))

            )}

          </div>

        </div>



        {active ? (

          <div className={`flex flex-1 flex-col ${active ? 'flex' : 'hidden md:flex'}`}>

            <div className="flex items-center gap-3 border-b border-gray-200 px-4 py-3">

              <button

                type="button"

                className="text-lg text-gray-600 md:hidden"

                onClick={() => setActiveId(null)}

              >

                ←

              </button>

              <UserAvatar

                src={resolveMediaUrl(active.participantAvatar)}

                username={active.participantUsername}

                size={40}

              />

              <span className="font-semibold">{active.participantUsername}</span>

              <button type="button" onClick={onClose} className="ml-auto hidden text-xl text-gray-500 md:block">×</button>

            </div>



            <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">

              {messages.map((msg) => {

                const own = msg.senderId === me._id

                return (

                  <div key={msg.id} className={`flex ${own ? 'justify-end' : 'justify-start'}`}>

                    <div className={`max-w-[70%] ${own ? 'items-end' : 'items-start'} flex flex-col gap-1`}>

                      {msg.type === 'image' && msg.imageUrl ? (

                        <img

                          src={msg.imageUrl}

                          alt="Rasm"

                          className="max-h-64 rounded-2xl object-cover"

                        />

                      ) : (

                        <div

                          className={`rounded-2xl px-4 py-2 text-sm ${

                            own ? 'bg-[#0095f6] text-white' : 'bg-gray-100 text-gray-900'

                          }`}

                        >

                          {msg.text}

                        </div>

                      )}

                      <span className={`text-[10px] ${own ? 'text-[#0095f6]/70' : 'text-gray-400'}`}>

                        {own ? formatReceipt(msg) : formatTimeAgo(msg.createdAt)}

                      </span>

                    </div>

                  </div>

                )

              })}

              <div ref={bottomRef} />

            </div>



            {imagePreview && (

              <div className="border-t border-gray-200 px-4 py-2">

                <div className="relative inline-block">

                  <img src={imagePreview} alt="Preview" className="h-20 rounded-lg object-cover" />

                  <button

                    type="button"

                    onClick={() => setImagePreview(null)}

                    className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-gray-800 text-xs text-white"

                  >

                    ×

                  </button>

                </div>

              </div>

            )}



            <div className="flex items-center gap-2 border-t border-gray-200 px-4 py-3">

              <button

                type="button"

                onClick={() => fileRef.current?.click()}

                className="text-[#0095f6] hover:text-[#1877f2]"

                aria-label="Rasm yuborish"

              >

                <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">

                  <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0 0 22.5 18.75V5.25A2.25 2.25 0 0 0 20.25 3H3.75A2.25 2.25 0 0 0 1.5 5.25v13.5A2.25 2.25 0 0 0 3.75 21Z" />

                </svg>

              </button>

              <input

                ref={fileRef}

                type="file"

                accept="image/*"

                className="hidden"

                onChange={(e) => {

                  const file = e.target.files?.[0]

                  if (file) void onFile(file)

                  e.target.value = ''

                }}

              />

              <input

                value={text}

                onChange={(e) => setText(e.target.value)}

                onKeyDown={(e) => {

                  if (e.key === 'Enter' && !e.shiftKey) {

                    e.preventDefault()

                    void send()

                  }

                }}

                placeholder="Xabar yozing..."

                className="flex-1 rounded-full border border-gray-300 px-4 py-2 text-sm outline-none focus:border-gray-400"

              />

              <button

                type="button"

                disabled={sending || (!text.trim() && !imagePreview)}

                onClick={() => void send()}

                className="font-semibold text-[#0095f6] hover:text-[#1877f2] disabled:opacity-40"

              >

                Yuborish

              </button>

            </div>

          </div>

        ) : (

          <div className="hidden flex-1 items-center justify-center text-gray-400 md:flex">

            <p className="text-sm">Suhbatni tanlang</p>

          </div>

        )}

      </div>

    </div>

  )

}



const ConversationRow = ({

  conv,

  active,

  onClick,

}: {

  conv: Conversation

  active: boolean

  onClick: () => void

}) => (

  <button

    type="button"

    onClick={onClick}

    className={`flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-gray-50 ${active ? 'bg-gray-50' : ''}`}

  >

    <UserAvatar

      src={resolveMediaUrl(conv.participantAvatar)}

      username={conv.participantUsername}

      size={56}

    />

    <div className="min-w-0 flex-1">

      <p className="truncate text-sm font-semibold">{conv.participantUsername}</p>

      <p className="truncate text-xs text-gray-500">

        {conv.lastPreview || 'Xabar yo\'q'}

      </p>

    </div>

    {conv.unreadCount > 0 && (

      <span className="flex h-2 w-2 shrink-0 rounded-full bg-[#0095f6]" />

    )}

  </button>

)


