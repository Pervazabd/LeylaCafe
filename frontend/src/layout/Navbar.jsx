import { useEffect, useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Clock3,
  Home,
  Images,
  Info,
  MapPin,
  Menu,
  Phone,
  X,
} from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import cafeLeylaLogo from '../assets/cafeLeyla-logo.png'
const navigation = [
  { label: 'Ana Sayfa', to: '/', icon: Home },
  { label: 'Menü', to: '/#menu', icon: BookOpen },
  { label: 'Hakkımızda', to: '/hakkimizda', icon: Info },
  { label: 'Galeri', to: '/galeri', icon: Images },
  { label: 'İletişim', to: '/iletisim', icon: Phone },
]

function InstagramIcon({ size = 18 }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="18" cy="6" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 30)

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsMenuOpen(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-500 ${isScrolled ? 'shadow-[0_8px_35px_rgba(61,40,25,0.09)]' : ''
        }`}
    >
      <div
        className={`hidden overflow-hidden bg-[#38251D] text-[#E8D5BD] transition-all duration-500 md:block ${isScrolled ? 'max-h-0' : 'max-h-12'
          }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-8 py-2.5 text-[11px] tracking-wide lg:px-12">
          <div className="flex items-center gap-2">
            <Clock3 size={14} strokeWidth={1.6} />
            <span>Her gün 09:00 – 23:00</span>
          </div>

          <span className="hidden font-light tracking-[0.2em] lg:block">
            GÜZEL ANLAR, TAZE KAHVELER
          </span>

          <div className="flex items-center gap-5">
            <Link
              to="/iletisim"
              onClick={closeMenu}
              className="flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <MapPin size={14} strokeWidth={1.6} />
              Konum
            </Link>

            <a
              href="https://www.instagram.com/leylacafe11/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="transition-colors hover:text-white"
            >
              <InstagramIcon size={15} />
            </a>
          </div>
        </div>
      </div>

      <div className="relative z-50 border-b border-[#E9DFD2] bg-[#FFFCF7]/95 backdrop-blur-xl">
        <div
          className={`mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-5 transition-all duration-500 sm:px-8 lg:px-12 ${isScrolled ? 'h-[76px]' : 'h-[88px] lg:h-[100px]'
            }`}
        >
          <Link
            to="/"
            aria-label="Café Leyla ana sayfa"
            onClick={closeMenu}
            className="group flex shrink-0 items-center gap-3"
          >
            <img
              src={cafeLeylaLogo}
              alt="Café Leyla — Bilecik / Merkez"
              className="h-[68px] w-[136px] object-contain transition-transform duration-300 group-hover:scale-[1.03] sm:h-[76px] sm:w-[152px] lg:h-[84px] lg:w-[168px]"
            />
          </Link>

          <nav
            aria-label="Ana menü"
            className="hidden items-center gap-6 lg:flex xl:gap-9"
          >
            {navigation.map((item) => {
              const isActive = pathname === item.to

              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={isActive ? 'page' : undefined}
                  className={`group relative whitespace-nowrap py-3 text-[13px] font-medium transition-colors duration-300 ${isActive
                    ? 'text-[#A67B55]'
                    : 'text-[#59483B] hover:text-[#A67B55]'
                    }`}
                >
                  {item.label}
                  <span
                    className={`absolute bottom-1 left-1/2 h-[2px] -translate-x-1/2 rounded-full bg-[#A67B55] transition-all duration-300 ${isActive ? 'w-5' : 'w-0 group-hover:w-full'
                      }`}
                  />
                </Link>
              )
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-3">
            <Link
              to="/rezervasyon"
              className="group relative hidden items-center gap-2.5 overflow-hidden rounded-xl bg-[#684631] px-5 py-3.5 text-[13px] font-medium text-[#FFF8EE] shadow-[0_5px_15px_rgba(104,70,49,0.15)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#38251D] hover:shadow-lg active:scale-95 sm:flex"
            >
              <CalendarDays size={17} strokeWidth={1.7} />
              <span>Rezervasyon</span>
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>

            <button
              type="button"
              aria-label={isMenuOpen ? 'Menüyü kapat' : 'Menüyü aç'}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
              className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-[#E6D8C8] bg-[#F7EFE4] text-[#684631] transition-all duration-300 hover:bg-[#EDE0CF] active:scale-95 lg:hidden"
            >
              <Menu
                size={23}
                strokeWidth={1.7}
                className={`absolute transition-all duration-300 ${isMenuOpen
                  ? 'rotate-90 scale-50 opacity-0'
                  : 'rotate-0 scale-100 opacity-100'
                  }`}
              />
              <X
                size={23}
                strokeWidth={1.7}
                className={`absolute transition-all duration-300 ${isMenuOpen
                  ? 'rotate-0 scale-100 opacity-100'
                  : '-rotate-90 scale-50 opacity-0'
                  }`}
              />
            </button>
          </div>
        </div>

        <div
          id="mobile-navigation"
          inert={!isMenuOpen}
          className={`absolute left-0 top-full z-50 w-full origin-top overflow-hidden border-b border-[#E9DFD2] bg-[#FFFCF7] shadow-xl transition-all duration-500 ease-out lg:hidden ${isMenuOpen
            ? 'visible translate-y-0 opacity-100'
            : 'pointer-events-none invisible -translate-y-4 opacity-0'
            }`}
        >
          <div className="max-h-[75dvh] overflow-y-auto px-5 pb-7 pt-3 sm:px-8">
            <div className="mb-3 flex items-center gap-3 px-3">
              <span className="text-[10px] font-semibold tracking-[0.25em] text-[#A67B55]">
                KEŞFEDİN
              </span>
              <span className="h-px flex-1 bg-[#E9DFD2]" />
            </div>

            <nav
              aria-label="Mobil menü"
              className="flex flex-col gap-1.5"
            >
              {navigation.map((item, index) => {
                const Icon = item.icon
                const isActive = pathname === item.to

                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={closeMenu}
                    style={{
                      transitionDelay: isMenuOpen ? `${index * 65}ms` : '0ms',
                    }}
                    className={`group flex items-center gap-3.5 rounded-xl px-4 py-3.5 transition-all duration-300 ${isMenuOpen
                      ? 'translate-x-0 opacity-100'
                      : '-translate-x-6 opacity-0'
                      } ${isActive
                        ? 'bg-[#EFE2D2] text-[#684631]'
                        : 'text-[#59483B] hover:bg-[#F5EDE2]'
                      }`}
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EDE1D2] text-[#684631]">
                      <Icon size={19} strokeWidth={1.6} />
                    </span>
                    <span className="flex-1 text-sm font-medium">
                      {item.label}
                    </span>
                    <ArrowRight
                      size={17}
                      strokeWidth={1.5}
                      className="text-[#A67B55] transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                )
              })}
            </nav>

            <Link
              to="/rezervasyon"
              onClick={closeMenu}
              className={`mt-5 flex items-center justify-center gap-3 rounded-xl bg-[#684631] px-5 py-4 text-sm font-medium text-[#FFF8EE] transition-all duration-500 hover:bg-[#38251D] ${isMenuOpen
                ? 'translate-y-0 opacity-100'
                : 'translate-y-4 opacity-0'
                }`}
            >
              <CalendarDays size={19} strokeWidth={1.7} />
              Masa Rezervasyonu
              <ArrowUpRight size={17} />
            </Link>

            <div className="mt-6 flex items-center justify-between border-t border-[#E9DFD2] pt-5">
              <div className="flex items-center gap-2 text-xs text-[#9C795B]">
                <Clock3 size={16} />
                09:00 – 23:00
              </div>
              <div className="flex items-center gap-2">
                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E6D8C8] text-[#684631] hover:bg-[#EFE2D2]"
                >
                  <InstagramIcon />
                </a>
                <Link
                  to="/iletisim"
                  aria-label="Konum ve iletişim"
                  onClick={closeMenu}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E6D8C8] text-[#684631] hover:bg-[#EFE2D2]"
                >
                  <MapPin size={18} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <button
          type="button"
          aria-label="Menüyü kapat"
          onClick={closeMenu}
          className="fixed inset-0 z-40 bg-[#38251D]/30 backdrop-blur-[3px] lg:hidden"
        />
      )}
    </header>
  )
}

export default Navbar
