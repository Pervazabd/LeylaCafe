import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar.jsx'

function Layout() {
  const { pathname } = useLocation()

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-[#f7f5ef] font-sans text-[#233d32]">
      <Navbar />
      <div key={pathname} className="flex flex-1 flex-col">
        <main className="flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default Layout
