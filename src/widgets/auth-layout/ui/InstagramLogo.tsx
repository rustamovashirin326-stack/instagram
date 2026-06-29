export const InstagramLogo = ({ size = 'lg' }: { size?: 'sm' | 'lg' }) => {
  const className = size === 'lg' ? 'text-[42px] leading-none' : 'text-2xl'

  return (
    <h1 className={`text-center font-serif italic tracking-tight text-gray-900 ${className}`}>
      Instagram
    </h1>
  )
}
