import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";

type VoiceMemoProps = {
  text: string;       
  duration?: number; 
  bars?: number;
};

// Fixed heights so the waveform looks the same every render
const HEIGHTS = [
  30, 55, 80, 45, 70, 95, 50, 35, 75, 55, 90, 40, 65, 85, 45, 60,
  30, 70, 50, 80, 40, 65, 90, 50, 35, 70, 55, 80, 45, 30, 60, 40,
];

export default function VoiceMemo({ text, duration = 7, bars = 32 }: VoiceMemoProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.5 });

  const [time, setTime] = useState(0);
  const [finished, setFinished] = useState(false);

  const words = text.split(" ");

  useEffect(() => {
    // Don't animate if: not on screen, reduced motion, or already played through
    if (!inView || reduce || finished) return;

    const start = performance.now();
    let raf = 0;

    const tick = () => {
      const t = (performance.now() - start) / 1000;
      if (t >= duration) {
        setTime(duration);
        setFinished(true); // seen it, so don't replay again
        return;
      }
      setTime(t);
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    // Runs when they scroll away mid-play: stops the animation
    return () => cancelAnimationFrame(raf);
  }, [inView, reduce, finished, duration]);

  // What to show right now
  const shown =
    reduce || finished ? duration // fully revealed
    : inView ? time               // animating
    : 0;                          // scrolled away before finishing, so reset for next time

  const progress = shown / duration;

  return (
    <div ref={ref}>
      {/* Waveform: decorative */}
      <div aria-hidden="true" className="flex items-center gap-4 md:gap-5">
        <div className="flex h-10 flex-1 items-center gap-[3px] md:h-14">
          {HEIGHTS.slice(0, bars).map((h, i) => (
            <span
              key={i}
              className="flex-1 rounded-full bg-[#6E8891] transition-opacity duration-150"
              style={{ height: `${h}%`, opacity: i / bars < progress ? 1 : 0.28 }}
            />
          ))}
        </div>
        <span className="font-mono text-sm text-[#5f5e5a]">
          0:{String(Math.floor(shown)).padStart(2, "0")}
        </span>
      </div>

      {/* Transcript: real text, always readable by screen readers */}
      <p className="mt-7 font-display text-[clamp(1.6rem,4cqw,2.6rem)] leading-[1.15]">
        {words.map((word, i) => (
          <span
            key={i}
            className="transition-opacity duration-200"
            style={{ opacity: shown >= (i / words.length) * duration ? 1 : 0.28 }}
          >
            {word}{" "}
          </span>
        ))}
      </p>
    </div>
  );
}