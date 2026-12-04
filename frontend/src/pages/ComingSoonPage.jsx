import { Link } from 'react-router-dom'

function ComingSoonPage({ title }) {
  return (
    <section className="mx-auto flex min-h-[calc(100svh-var(--header-h,88px))] max-w-7xl flex-col items-center justify-center px-5 py-16 text-center">
      <span className="text-[10px] font-semibold tracking-[0.3em] text-[#a87c50]">
        ÇOK YAKINDA
      </span>
      <h1 className="menu-serif mt-4 text-5xl text-[#35241c] md:text-6xl">
        {title}
        <span className="text-[#b58b60]">.</span>
      </h1>
      <p className="mt-4 max-w-[360px] text-sm leading-relaxed text-[#827263]">
        Bu bölüm hazırlanıyor. O zamana kadar menümüze göz atabilirsiniz.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          to="/#menu"
          className="rounded-xl bg-[#65432e] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#35241c] active:scale-[0.98]"
        >
          Menüyü İncele
        </Link>
        <Link
          to="/"
          className="rounded-xl border border-[#dfd3c4] px-6 py-3.5 text-sm font-semibold text-[#65432e] transition-all duration-300 hover:bg-[#ede3d6] active:scale-[0.98]"
        >
          Ana Sayfa
        </Link>
      </div>
    </section>
  )
}

export default ComingSoonPage
