import { useEffect, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  useMotionValue,
  useMotionValueEvent,
  type MotionValue,
} from "motion/react";
import Section from "../components/Section";
import SectionHeading from "../components/SectionHeading";
import { useMediaQuery } from "../hooks/useMediaQuery.tsx"

type Step = { verb: string; blurb: string; tools: string[] };

const steps: Step[] = [
  { verb: "Design",  blurb: "Figma files into clean, responsive layouts.",
    tools: ["Figma", "Photoshop", "Design systems"] 
  },
  { verb: "Build",   blurb: "Reusable components that hold up.",            
    tools: ["React", "TypeScript", "Next.js", "Tailwind", "Vite"] 
  },
  { verb: "Ship",    blurb: "Content live on the CMS, on deadline.",         
    tools: ["Strapi", "WordPress", "Shopify", "Netlify"] 
  },
  { verb: "Measure", blurb: "Fast, accessible, and tracked.",                
    tools: ["WCAG", "Lighthouse", "GA4", "GTM", "SEO"] 
  },
];

export default function SkillsSection() {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  // 0 when the timeline's top hits 80% down the screen, 1 when its bottom reaches the middle
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.5"],
  });

  // What the timeline actually displays
  const progress = useMotionValue(0);
  const done = useRef(false);

  // Follow the scroll until it completes once, then lock at 1
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (done.current) return;
    progress.set(v);
    if (v >= 0.99) {
      done.current = true;
      progress.set(1);
    }
  });

  // If the page loads already scrolled past this section, show it complete
  useEffect(() => {
    if (scrollYProgress.get() >= 0.99) {
      done.current = true;
      progress.set(1);
    }
  }, [scrollYProgress, progress]);

  // Vertical line grows down on mobile/tablet; horizontal line grows right on desktop
  const lineStyle = reduce
    ? undefined
    : isDesktop
      ? { scaleX: progress }
      : { scaleY: progress };

  return (
    <Section id="skills">
      <SectionHeading
        title="Process"
        tagline="Not a bag of tricks, just my repertoire, put to work."
        size={30.5}
        color="#2b272e"
      />

      <ol ref={ref} className="relative grid gap-10 pl-10 lg:grid-cols-4 lg:gap-8 lg:pl-0">
        {/* The line */}
        <motion.span
          aria-hidden="true"
          style={lineStyle}
          className="absolute left-[11px] top-2 bottom-2 w-[1.5px] origin-top bg-[#2b272e]
                     lg:left-0 lg:right-0 lg:top-[68px] lg:bottom-auto lg:h-[1.5px] lg:w-auto lg:origin-left"
        />

        {steps.map((step, i) => (
          <li key={step.verb} className="relative md:grid md:grid-cols-[150px_1fr] md:gap-6 lg:block">
            <Dot
              progress={progress}
              threshold={i / (steps.length - 1)}
              reduce={!!reduce}
            />

            <div>
              <p className="mb-1 text-xs tracking-[0.15em] text-[#2b272e]">STEP 0{i + 1}</p>
              <h3 className="font-display text-3xl leading-none text-[#2b272e] lg:text-4xl">
                {step.verb}
              </h3>
            </div>

            <div>
              <p className="mt-2 text-[#2b272e] lg:mt-0">{step.blurb}</p>
              <p className="mt-2 leading-relaxed">{step.tools.join(" · ")}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

/* Each dot watches the progress and pops in when the line reaches it */
function Dot({
  progress,
  threshold,
  reduce,
}: {
  progress: MotionValue<number>;
  threshold: number;
  reduce: boolean;
}) {
  // Scale from 0 to 1 over a short window just before the line arrives
  const scale = useTransform(progress, [Math.max(threshold - 0.06, 0), threshold], [0, 1]);

  return (
    <motion.span
      aria-hidden="true"
      style={reduce ? undefined : { scale }}
      className="absolute -left-[34px] top-1 h-3 w-3 rounded-full bg-[#2b272e]
                 ring-[3px] ring-[#2b272e] outline outline-[1.5px] outline-[#2b272e]
                 lg:static lg:my-4 lg:block"
    />
  );
}