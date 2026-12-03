import MainNav from './components/MainNav'
import MobileNav from './components/MobileNav'
import SectionHeading from './components/SectionHeading'
import SmallCard from './components/SmallCard'
import TagList from './components/TagList'

function App() {
  return (
    <>
      <header>
        <MobileNav />
        <MainNav />
      </header>

      <main>
        <section className="relative px-6 pt-24 md:px-10 mb-10">
          <div className="relative mx-auto max-w-6xl">
            <div className="mb-2 flex justify-between text-[14px] lg:text-[18px] leading-tight mb-[-2px] md:mb-[-15px] lg:mb-[-30px]">
              <p>Front-End<br />Engineer</p>
              <p>Web<br />Developer</p>
              <p>Since 2022</p>
            </div>
            <div className="@container mx-auto max-w-6xl">
              <h1
                aria-hidden="true"
                className="relative z-10 whitespace-nowrap font-display leading-[0.8]
               tracking-[-0.04em] text-[#46523e] text-[38.5cqw]"
              >
                Cindy
              </h1>
            </div>

            <div className="relative z-20 bg-[#46523e] h-[40svh] md:h-[60svh] mt-[-6px] md:mt-[-8px] lg:mt-[-15px]">
              <h2 className="block text-center p-10 text-[#f0f2e9]">
                I'm on a mission to make the internet more user friendly and less likely of throwing your phone against a wall.
                <br />
                <br />
                I engineer websites to develop efficiently and timely.
              </h2>
            </div>

          </div>
        </section>

        <section className="bg-[#eeefd6] px-6 py-10">
          <div className="mx-auto max-w-6xl">
          <SectionHeading title="Big platforms, quick launches, all shipped on time." description="A museum platform with millions of artworks, an e-commerce brand, and a stack of restaurant sites that never stop launching something new. Some took months, some took an afternoon. Everyone of them went live." />
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6">
            <SmallCard img="/" pretext="content platform" title="Curationist" description="A home for 4.4M+ museum artifacts, where anyone can curate their own art collections. I built the responsive React components behind the browsing experience." tags="React, TypeScript, Tailwind, Next.js, Jira, Git" linktext="View Site" />
            <SmallCard img="/" pretext="content platform" title="Curationist" description="A home for 4.4M+ museum artifacts, where anyone can curate their own art collections. I built the responsive React components behind the browsing experience." tags="React, TypeScript, Tailwind, Next.js, Jira, Git" linktext="View Site" />
            <SmallCard img="/" pretext="content platform" title="Curationist" description="A home for 4.4M+ museum artifacts, where anyone can curate their own art collections. I built the responsive React components behind the browsing experience." tags="React, TypeScript, Tailwind, Next.js, Jira, Git" linktext="View Site" />
          </div>
          </div>
        </section>

        <section className="bg-[#2b2b2b] px-4 py-6">
          <SectionHeading title="Not a bag of tricks, just my repertoire." description="The languages and tools I reach for every week, from building components to making sure they work for everyone. No tricks, no buzzwords. Just what I actually use to get pages built, tested, and live." />
          <div className="grid grid-col-1 md:grid-col-2">

          </div>
        </section>

        <section className="bg-[#00945b]">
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
