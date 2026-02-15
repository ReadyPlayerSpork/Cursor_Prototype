import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Header } from './Header'
import './Layout.css'

export function Layout() {
  const location = useLocation()
  const navigate = useNavigate()
  const isMenu = location.pathname === '/menu'
  const isOnboarding = location.pathname === '/onboarding'

  return (
    <div className="layout">
      {!isOnboarding && (
        <Header
          onMenuClick={() => navigate('/menu')}
          onHomeClick={() => navigate('/')}
          showBack={!isMenu && location.pathname !== '/' && location.pathname !== '/friends'}
          onBackClick={() => navigate(-1)}
        />
      )}
      <main className="layout-main safe-bottom">
        <Outlet />
      </main>
    </div>
  )
}
