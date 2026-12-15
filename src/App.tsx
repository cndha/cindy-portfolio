import MainNav from './components/MainNav'
import MobileNav from './components/MobileNav'
import HeroSection from './sections/HeroSection'
import WorkSection from './sections/WorkSection'
import SkillsSection from './sections/SkillsSection'
import AboutSection from './sections/AboutSection'
import ContactSection from './sections/ContactSection'

function App() {
  return (
    <>
      <header className="sticky top-0 z-50 bg-[#f0f2e9]/65 backdrop-blur-md py-[1px] md:pb-2">
        <MobileNav />
        <MainNav />
      </header>

      <main>
        <HeroSection />
        <WorkSection />
        <SkillsSection />
        <AboutSection />
        <ContactSection />
      </main>
    </>
  )
}

export default App
