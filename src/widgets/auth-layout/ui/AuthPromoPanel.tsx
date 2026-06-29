export const AuthPromoPanel = () => (
  <aside className="relative hidden flex-1 items-center justify-center overflow-hidden bg-white lg:flex">
    <div className="absolute left-10 top-10">
      <svg viewBox="0 0 24 24" className="h-10 w-10" aria-hidden>
        <defs>
          <linearGradient id="ig-grad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f09433" />
            <stop offset="25%" stopColor="#e6683c" />
            <stop offset="50%" stopColor="#dc2743" />
            <stop offset="75%" stopColor="#cc2366" />
            <stop offset="100%" stopColor="#bc1888" />
          </linearGradient>
        </defs>
        <path
          fill="url(#ig-grad)"
          d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"
        />
      </svg>
    </div>

    <div className="flex w-full max-w-[920px] items-center gap-10 px-10 xl:gap-16 xl:px-14">
      <div className="min-w-0 flex-1 pt-16">
        <h2 className="font-serif text-[1.75rem] leading-snug tracking-tight text-gray-900 xl:text-[2rem]">
          Yaqin do&apos;stlaringiz{' '}
          <span className="instagram-gradient font-semibold">hayotidagi lahzalarni</span>{' '}
          kuzating va ulashing.
        </h2>
      </div>

      <div className="relative hidden shrink-0 sm:block">
        <div className="relative h-[340px] w-[220px]">
          <div className="absolute -left-6 top-10 z-10 h-[260px] w-[150px] -rotate-6 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg">
            <div className="flex items-center gap-2 border-b border-gray-100 px-3 py-2">
              <div className="story-ring rounded-full p-[1.5px]">
                <div className="h-6 w-6 rounded-full bg-gradient-to-br from-violet-300 to-purple-400" />
              </div>
              <span className="text-[10px] font-semibold text-gray-700">dilnoza</span>
            </div>
            <div className="h-[calc(100%-40px)] bg-gradient-to-b from-violet-200 via-fuchsia-100 to-orange-100" />
          </div>

          <div className="absolute left-4 top-0 z-20 h-[300px] w-[165px] rotate-2 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl">
            <div className="flex gap-1 px-2 pt-2">
              <div className="h-0.5 flex-1 rounded-full bg-white/80" />
              <div className="h-0.5 flex-1 rounded-full bg-white/30" />
              <div className="h-0.5 flex-1 rounded-full bg-white/30" />
            </div>
            <div className="flex items-center gap-2 px-3 py-2">
              <div className="story-ring rounded-full p-[1.5px]">
                <div className="h-7 w-7 rounded-full bg-gradient-to-br from-sky-300 to-blue-400" />
              </div>
              <span className="text-[11px] font-semibold text-white drop-shadow">behruz</span>
            </div>
            <div className="h-[calc(100%-56px)] bg-gradient-to-br from-sky-200 via-indigo-200 to-purple-300" />
            <div className="absolute bottom-3 left-0 right-0 flex justify-center">
              <div className="flex items-center gap-3 rounded-full bg-black/20 px-4 py-1.5 backdrop-blur-sm">
                <svg className="h-4 w-4 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                </svg>
                <span className="text-[10px] text-white">Yuborish</span>
              </div>
            </div>
          </div>

          <div className="absolute -right-2 top-16 z-0 h-[240px] w-[140px] rotate-6 overflow-hidden rounded-2xl border border-gray-200 bg-white opacity-70 shadow-md">
            <div className="h-full bg-gradient-to-b from-amber-100 to-orange-200" />
          </div>
        </div>
      </div>
    </div>
  </aside>
)
