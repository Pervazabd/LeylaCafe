import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <section className="mx-auto flex min-h-[calc(100svh-var(--header-h,88px))] max-w-7xl flex-col items-center justify-center px-5 py-16 text-center">
      <p className="menu-serif text-[96px] italic leading-none text-[#b58b60] md:text-[128px]">
        404
      </p>
      <h1 className="menu-serif mt-2 text-3xl text-[#35241c] md:text-4xl">
        Aradığınız sayfa bulunamadı.
      </h1>
      <p className="mt-3 text-sm text-[#827263]">
        Bağlantı değişmiş ya da kaldırılmış olabilir.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          to="/"
          className="rounded-xl bg-[#65432e] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#35241c] active:scale-[0.98]"
        >
          Ana Sayfaya Dön
        </Link>
        <Link
          to="/#menu"
          className="rounded-xl border border-[#dfd3c4] px-6 py-3.5 text-sm font-semibold text-[#65432e] transition-all duration-300 hover:bg-[#ede3d6] active:scale-[0.98]"
        >
          Menüyü İncele
        </Link>
      </div>
    </section>
  )
}

export default NotFoundPage
