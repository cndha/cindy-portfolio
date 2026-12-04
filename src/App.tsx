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
      <header>
        <MobileNav />
        <MainNav />
      </header>

      <main>
        <HeroSection />
        <WorkSection />
        <SkillsSection />
        <AboutSection />
        <ContactSection />

        <section className="">
          <div>
            <h2>Big hair and a bigger brain.</h2>
            <p>I started in marketing, so I build websites with the goal in mind, not just the design file. I care how a page looks, and just as much whether it loads fast, works for everyone, and actually gets people to click.
              <br />
              These days I'm the go-to web developer for a San Diego restaurant group, juggling four sites and a promo calendar that never slows down. Before that, I built most of the front end for Curationist, a museum platform with 4.4M+ artworks, and freelanced for small businesses along the way.
              <br />
              I also spent 14 years in hospitality, so tight deadlines and last-minute changes don't rattle me. I'm easy to work with, I ask good questions, and the work gets done.</p>
          </div>
        </section>

        <section className="">
          <div>
            <h2>Let's team up and make something less frustrating.</h2>
            <p>I'm looking for my next front-end role. If your team ships fast and sweats the details, we'll get along just fine.</p>
          </div>
        </section>
      </main>
    </>
  )
}

export default App
