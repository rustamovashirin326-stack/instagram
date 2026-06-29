export const MetaLogo = ({ className = '' }: { className?: string }) => (
  <div className={`flex items-center justify-center gap-1.5 text-gray-500 ${className}`}>
    <svg viewBox="0 0 36 36" className="h-4 w-4" fill="currentColor" aria-hidden>
      <path d="M18 2c-2.5 3.5-5 7.5-5 11.5 0 2.8 2.2 5 5 5s5-2.2 5-5c0-4-2.5-8-5-11.5zm0 14c-1.4 0-2.5-1.1-2.5-2.5S16.6 11 18 11s2.5 1.1 2.5 2.5S19.4 16 18 16z" />
      <path d="M18 20c-5.5 0-10 4.5-10 10h4c0-3.3 2.7-6 6-6s6 2.7 6 6h4c0-5.5-4.5-10-10-10z" opacity="0" />
      <path d="M10 14c-3 4-5 8.5-5 13 0 1.1.9 2 2 2h2c0-3.5 2-6.5 4.5-8.5C12 18.5 10 16.5 10 14zm16 0c0 2.5-2 4.5-3.5 6.5 2.5 2 4.5 5 4.5 8.5h2c1.1 0 2-.9 2-2 0-4.5-2-9-5-13z" />
    </svg>
    <span className="text-sm font-semibold tracking-wide">Meta</span>
  </div>
)
