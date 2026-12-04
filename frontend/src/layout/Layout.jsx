import { useEffect, useLayoutEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'

// Sayfa değişince en üste, "#menu" gibi bir hash varsa o bölüme kaydırır.
// location.key her tıklamada değiştiği için aynı linke tekrar
// basıldığında da (ör. menüdeyken "Menü") kaydırma çalışır.
function useScrollManager() {
  const { pathname, hash, key } = useLocation()
  const previousPath = useRef(pathname)

  useLayoutEffect(() => {
    const samePage = previousPath.current === pathname
    previousPath.current = pathname

    if (!hash) {
      // Başka sayfaya geçişte anında, aynı sayfada (ör. Ana Sayfa'ya
      // tekrar basınca) yumuşak şekilde yukarı çık
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: samePage ? 'smooth' : 'instant',
      })
    }
  }, [pathname, hash, key])

  useEffect(() => {
    if (!hash) return

    const id = decodeURIComponent(hash.slice(1))
    let frame = 0
    let tries = 0

    // Hedef element render olana kadar birkaç kare bekle
    const scroll = () => {
      const target = document.getElementById(id)

      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      } else if (tries++ < 20) {
        frame = window.requestAnimationFrame(scroll)
      }
    }

    frame = window.requestAnimationFrame(scroll)
    return () => window.cancelAnimationFrame(frame)
  }, [pathname, hash, key])
}

function Layout() {
  const { pathname } = useLocation()
  useScrollManager()

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-[#f7f5ef] font-sans text-[#233d32]">

      <Navbar />

      <div key={pathname} className="page-enter flex flex-1 flex-col">
        <main className="flex-1">
          <Outlet />
        </main>
      </div>

      <Footer />

    </div>
  )
}

export default Layout
