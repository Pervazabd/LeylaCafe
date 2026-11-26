import { useEffect } from "react"
import { useLocation } from "react-router-dom"
import HeroSection from "../components/HeroSection.jsx"
import MenuPage from "./MenuPage.jsx"

function HomePage() {
  const { hash } = useLocation()

  useEffect(() => {
    if (hash === "#menu") {
      window.requestAnimationFrame(() => {
        document.getElementById("menu")?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      })
    }
  }, [hash])

  return (
    <>
      <HeroSection />
      <section id="menu" className="scroll-mt-24">
        <MenuPage />
      </section>
    </>
  )
}

export default HomePage
