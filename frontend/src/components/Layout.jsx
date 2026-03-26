import Container from 'react-bootstrap/Container'
import { Outlet, useLocation } from 'react-router-dom'
import AppNavbar from './AppNavbar'

export default function Layout() {
  const location = useLocation()
  const isAuthPage = location.pathname === '/login' || location.pathname === '/register'

  return (
    <div className="site-shell">
      {!isAuthPage ? <AppNavbar /> : null}
      <Container className="py-4 py-md-5">
        <Outlet />
      </Container>
    </div>
  )
}

