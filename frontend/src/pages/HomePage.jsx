import HeroSection from "../components/HeroSection.jsx"
import MenuPage from "./MenuPage.jsx"

// "#menu" bölümüne kaydırma Layout.jsx içindeki useScrollManager ile yapılır.
function HomePage() {
  return (
    <>
      <HeroSection />
      <section id="menu">
        <MenuPage />
      </section>
    </>
  )
}

export default HomePage
