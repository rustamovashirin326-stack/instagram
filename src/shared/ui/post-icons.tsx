type IconProps = { className?: string; filled?: boolean }

const stroke = {
  fill: 'none' as const,
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

/** Post yoqtirish */
export const PostLikeIcon = ({ className = 'h-6 w-6', filled }: IconProps) =>
  filled ? (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M16.792 3.904A4.989 4.989 0 0 1 21.5 9.122c0 3.072-2.652 4.959-5.197 7.222-2.512 2.243-3.865 3.469-4.303 3.752-.477-.309-2.143-1.823-4.303-3.752C5.141 14.072 2.5 12.167 2.5 9.122a4.989 4.989 0 0 1 4.708-5.218 4.21 4.21 0 0 1 3.675 1.941c.84 1.175.98 1.763 1.12 1.763s.278-.588 1.11-1.766a4.17 4.17 0 0 1 3.679-1.938Z" />
    </svg>
  ) : (
    <svg className={className} viewBox="0 0 24 24" aria-hidden>
      <path
        {...stroke}
        d="M16.792 3.904A4.989 4.989 0 0 1 21.5 9.122c0 3.072-2.652 4.959-5.197 7.222-2.512 2.243-3.865 3.469-4.303 3.752-.477-.309-2.143-1.823-4.303-3.752C5.141 14.072 2.5 12.167 2.5 9.122a4.989 4.989 0 0 1 4.708-5.218 4.21 4.21 0 0 1 3.675 1.941c.84 1.175.98 1.763 1.12 1.763s.278-.588 1.11-1.766a4.17 4.17 0 0 1 3.679-1.938Z"
      />
    </svg>
  )

/** Post izoh */
export const PostCommentIcon = ({ className = 'h-6 w-6' }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden>
    <path
      {...stroke}
      d="M20.656 17.008a9.993 9.993 0 1 0-3.59 3.615L22 22Z"
    />
  </svg>
)

/** Post ulashish */
export const PostShareIcon = ({ className = 'h-6 w-6' }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden>
    <line {...stroke} x1="22" y1="3" x2="9.218" y2="10.083" />
    <path
      {...stroke}
      d="M11.698 20.334 22 3 2 3l7.218 7.084 2.48 10.25Z"
    />
  </svg>
)

/** Post saqlash */
export const PostSaveIcon = ({ className = 'h-6 w-6', filled }: IconProps) =>
  filled ? (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <polygon points="20 21 12 13.44 4 21 4 3 20 3 20 21" />
    </svg>
  ) : (
    <svg className={className} viewBox="0 0 24 24" aria-hidden>
      <polygon {...stroke} points="20 21 12 13.44 4 21 4 3 20 3 20 21" />
    </svg>
  )
