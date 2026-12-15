export default function HeroSection() {
  return (
    <section className="relative px-6 pt-26 md:pt-50 lg:pt-80 md:px-10 mb-10">
      <div className="relative mx-auto max-w-6xl">
        <div className="mb-2 flex justify-between text-[14px] lg:text-[18px] leading-tight mb-[-2px] md:mb-[-15px] lg:mb-[-30px]">
          <p>Front-End<br />Engineer</p>
          <p className="-ml-[2em] md:-ml-[5em] lg:-ml-[8em]">Web<br />Developer</p>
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

        <div className="relative z-20 flex min-h-[40svh] items-center justify-center bg-[#46523e] mt-[-6px] md:min-h-[50svh] md:mt-[-10px] lg:mt-[-15px]">
          <div className="max-w-[60ch] px-6 md:px-12 lg:px-28 py-10 text-center text-[#f0f2e9] text-[21px] md:text-[30px]">
            <p>
              I'm a front-end developer, and I'm here so fewer people throw their phone against
              the wall (or rage-slam their keyboard).
            </p>
            <p className="mt-6 lg:mt-10">
              Whether it's big code-heavy builds or design-forward sites, I prioritize two things:
              an experience that actually works and feels thoughtful for the user, and beautiful
              websites built efficiently.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}