import { useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { useCurrentUser } from '@/features/auth/model/store'
import { CreatePostModal } from '@/features/post'
import { MessagesPanel, messagesPanel, useMessagesPanel, useUnreadMessagesCount } from '@/features/messages'
import { NotificationsPanel, useUnreadNotificationsCount } from '@/features/notifications'
import { UserAvatar } from '@/entities/user'
import { resolveMediaUrl } from '@/shared/lib/media'
import { PATHS, buildPath } from '@/shared/config/routes'
import {
  CreateIcon,
  ExploreIcon,
  HeartIcon,
  HomeIcon,
  MessengerIcon,
  SearchIcon,
} from '@/shared/ui/nav-icons'

const iconClass = ({ isActive }: { isActive: boolean }) =>
  `flex items-center gap-4 rounded-lg px-3 py-3 transition hover:bg-gray-100 ${
    isActive ? 'font-bold' : ''
  }`

const NavIcon = ({ children }: { children: React.ReactNode }) => (
  <span className="relative flex h-6 w-6 shrink-0 items-center justify-center">{children}</span>
)

const mobileNavClass = ({ isActive }: { isActive: boolean }) =>
  `flex flex-1 flex-col items-center justify-center py-2 ${isActive ? 'font-bold text-black' : 'text-gray-600'}`

export const MainLayout = () => {
  const { data: me } = useCurrentUser()
  const profilePath = me ? buildPath.profile(me.username) : PATHS.SETTINGS
  const [createOpen, setCreateOpen] = useState(false)
  const { open: messagesOpen, startPeer: messagesStartPeer } = useMessagesPanel()
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const unreadMessages = useUnreadMessagesCount()
  const unreadNotifications = useUnreadNotificationsCount(me?._id)

  const Badge = ({ count }: { count: number }) =>
    count > 0 ? (
      <span className="absolute -right-1.5 -top-1.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
        {count > 9 ? '9+' : count}
      </span>
    ) : null

  const openMessages = () => {
    messagesPanel.open()
    setNotificationsOpen(false)
  }

  const toggleNotifications = () => {
    setNotificationsOpen((v) => !v)
    messagesPanel.close()
  }

  return (
    <div className="min-h-screen bg-white pb-14 md:pb-0">
      <aside className="fixed left-0 top-0 z-50 hidden h-screen w-[72px] border-r border-gray-200 bg-white md:flex xl:w-[244px]">
        <nav className="flex w-full flex-col px-3 py-6">
          <NavLink to={PATHS.FEED} className="mb-6 px-3">
            <span className="hidden font-serif text-2xl italic xl:block">Instagram</span>
            <svg className="block h-7 w-7 xl:hidden" viewBox="0 0 24 24" aria-hidden>
              <defs>
                <linearGradient id="nav-ig" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#f09433" />
                  <stop offset="50%" stopColor="#dc2743" />
                  <stop offset="100%" stopColor="#bc1888" />
                </linearGradient>
              </defs>
              <path fill="url(#nav-ig)" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
            </svg>
          </NavLink>

          <div className="flex flex-1 flex-col gap-1">
            <NavLink to={PATHS.FEED} end className={iconClass}>
              {({ isActive }) => (
                <>
                  <NavIcon><HomeIcon filled={isActive} /></NavIcon>
                  <span className="hidden text-base xl:block">Bosh sahifa</span>
                </>
              )}
            </NavLink>

            <NavLink to={PATHS.SEARCH} className={iconClass}>
              <NavIcon><SearchIcon /></NavIcon>
              <span className="hidden text-base xl:block">Qidiruv</span>
            </NavLink>

            <NavLink to={PATHS.EXPLORE} className={iconClass}>
              <NavIcon><ExploreIcon /></NavIcon>
              <span className="hidden text-base xl:block">Qiziqarli</span>
            </NavLink>

            <button
              type="button"
              onClick={toggleNotifications}
              className={`${iconClass({ isActive: notificationsOpen })} relative w-full text-left`}
            >
              <NavIcon>
                <HeartIcon filled={notificationsOpen} />
                <Badge count={unreadNotifications} />
              </NavIcon>
              <span className="hidden text-base xl:block">Bildirishnomalar</span>
            </button>

            <button
              type="button"
              onClick={openMessages}
              className={`${iconClass({ isActive: messagesOpen })} relative w-full text-left`}
            >
              <NavIcon>
                <MessengerIcon filled={messagesOpen} />
                <Badge count={unreadMessages} />
              </NavIcon>
              <span className="hidden text-base xl:block">Xabarlar</span>
            </button>

            <button
              type="button"
              onClick={() => setCreateOpen(true)}
              className={`${iconClass({ isActive: false })} w-full text-left`}
            >
              <NavIcon><CreateIcon /></NavIcon>
              <span className="hidden text-base xl:block">Yaratish</span>
            </button>

            <NavLink to={profilePath} className={iconClass}>
              <NavIcon>
                <UserAvatar
                  src={resolveMediaUrl(me?.avatar)}
                  username={me?.username ?? 'user'}
                  size={24}
                />
              </NavIcon>
              <span className="hidden text-base xl:block">Profil</span>
            </NavLink>
          </div>
        </nav>
      </aside>

      <main className="min-h-screen w-full md:pl-[72px] xl:pl-[244px]">
        <Outlet />
      </main>

      <nav className="fixed bottom-0 left-0 right-0 z-50 flex border-t border-gray-200 bg-white md:hidden">
        <NavLink to={PATHS.FEED} end className={mobileNavClass}>
          {({ isActive }) => <HomeIcon filled={isActive} />}
        </NavLink>
        <NavLink to={PATHS.SEARCH} className={mobileNavClass}>
          <SearchIcon />
        </NavLink>
        <button type="button" onClick={() => setCreateOpen(true)} className={mobileNavClass({ isActive: false })}>
          <CreateIcon />
        </button>
        <button
          type="button"
          onClick={openMessages}
          className={`relative ${mobileNavClass({ isActive: messagesOpen })}`}
        >
          <MessengerIcon filled={messagesOpen} />
          {unreadMessages > 0 && (
            <span className="absolute right-1/4 top-1.5 h-2 w-2 rounded-full bg-red-500" />
          )}
        </button>
        <button
          type="button"
          onClick={toggleNotifications}
          className={`relative ${mobileNavClass({ isActive: notificationsOpen })}`}
        >
          <HeartIcon filled={notificationsOpen} />
          {unreadNotifications > 0 && (
            <span className="absolute right-1/4 top-1.5 h-2 w-2 rounded-full bg-red-500" />
          )}
        </button>
        <NavLink to={profilePath} className={mobileNavClass}>
          <UserAvatar
            src={resolveMediaUrl(me?.avatar)}
            username={me?.username ?? 'user'}
            size={24}
          />
        </NavLink>
      </nav>

      <CreatePostModal open={createOpen} onClose={() => setCreateOpen(false)} />
      <MessagesPanel
        open={messagesOpen}
        onClose={() => messagesPanel.close()}
        startPeer={messagesStartPeer}
      />
      <NotificationsPanel open={notificationsOpen} onClose={() => setNotificationsOpen(false)} />
    </div>
  )
}
