import { Outlet, useLocation } from 'react-router-dom'
import { PATHS } from '@/shared/config/routes'
import { AuthFooter } from './AuthFooter'
import { AuthPromoPanel } from './AuthPromoPanel'

export const AuthLayout = () => {
  const { pathname } = useLocation()
  const isLogin = pathname === PATHS.LOGIN

  if (isLogin) {
    return (
      <div className="flex min-h-screen bg-white">
        <AuthPromoPanel />
        <div className="flex flex-1 flex-col items-center justify-center px-6 py-10">
          <div className="w-full max-w-[350px]">
            <Outlet />
          </div>
          <div className="mt-8 w-full max-w-[350px]">
            <AuthFooter />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col items-center bg-white px-4 py-8">
      <div className="w-full max-w-[400px]">
        <Outlet />
      </div>
      <div className="mt-10 w-full max-w-[400px]">
        <AuthFooter />
      </div>
    </div>
  )
}
