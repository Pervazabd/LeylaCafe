import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <section className="mx-auto flex min-h-[calc(100vh-100px)] max-w-7xl flex-col items-center justify-center px-5 text-center">
      <p className="font-serif text-6xl text-[#294438]">404</p>
      <h1 className="mt-3 text-xl font-semibold text-[#233d32]">
        Sayfa bulunamadı
      </h1>
      <Link
        className="mt-6 rounded-[3px] bg-[#294438] px-5 py-3 text-sm font-medium text-[#fffdf8] no-underline transition-colors hover:bg-[#a45e3b]"
        to="/"
      >
        Ana sayfaya dön
      </Link>
    </section>
  )
}

export default NotFoundPage
