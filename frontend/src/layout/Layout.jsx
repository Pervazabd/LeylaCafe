
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'

function Layout() {
  const { pathname } = useLocation()

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-[#f7f5ef] font-sans text-[#233d32]">

      <Navbar />

      <div key={pathname} className="flex flex-1 flex-col">
        <main className="flex-1">
          <Outlet />
        </main>
      </div>

      <Footer />

    </div>
  )
}

export default Layout
