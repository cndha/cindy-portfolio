import Section from "../components/Section";
import SectionHeading from "../components/SectionHeading";
import Polaroid from "../components/Polaroid";

const facts = [
  { value: "14 yrs", label: "in hospitality, so deadlines don't rattle me" },
  { value: "4.4M+", label: "artworks on a platform I built the front end for" },
  { value: "1 dev", label: "for 4 restaurant sites and 6 locations" },
];

export default function AboutSection() {
  return (
    <Section id="about" className="lg:mb-12">
      <SectionHeading
        title="About"
        tagline="Big hair and a bigger brain."
        size={37}
        color="#c98784"
      />
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <div className="flex justify-center lg:relative lg:block lg:h-[480px]">
          <Polaroid
            src="/images/cindy-then.webp"
            alt="Cindy in 2021, learning to code at her laptop"
            caption="2021 · learning to code"
            rotate={-6}
            className="z-10 w-[46%] -mr-3 max-w-[260px]
                       lg:absolute lg:left-0 lg:top-0 lg:mr-0 lg:w-[260px]"
          />
          <Polaroid
            src="/images/cindy-now.webp"
            alt="Cindy in 2026, working on her laptop in an armchair"
            caption="2026 · shipping it"
            rotate={5}
            delay={0.2}
            className="z-20 mt-6 w-[46%] -ml-3 max-w-[260px]
                       lg:absolute lg:left-[150px] lg:top-[150px] lg:ml-0 lg:mt-0 lg:w-[270px]"
          />
        </div>

        <div className="mx-auto max-w-[60ch] lg:mx-0">
          <p className="mb-4 text-lg leading-relaxed">
            I'm a front-end developer in San Diego who got here through marketing, so I build
            websites with the goal in mind, not just the design file. I care how a page looks,
            and just as much whether it loads fast, works for everyone, and gets people to click.
          </p>
          <p className="mb-4 text-lg leading-relaxed">
            These days I'm the go-to web developer for a San Diego restaurant group, juggling
            four sites and a promo calendar that never slows down. Before that, I built most of
            the React front end for Curationist, a museum platform with 4.4M+ artworks.
          </p>
          <p className="text-lg leading-relaxed">
            And before tech? Fourteen years in hospitality. Easy to work with, and the work gets done.
          </p>

          <dl className="mt-8 grid grid-cols-3 gap-4">
            {facts.map((fact) => (
              <div key={fact.value} className="border-t border-[#C08884] pt-3">
                <dt className="font-display text-2xl leading-none text-[#C08884] md:text-3xl">
                  {fact.value}
                </dt>
                <dd className="mt-1 text-xs text-[#5f5e5a] md:text-sm">{fact.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  )
}