import { motion, useReducedMotion } from "motion/react";

type PolaroidProps = {
  src: string;
  alt: string;
  caption: string;
  rotate: number;        // degrees, e.g. -6 or 5
  delay?: number;
  className?: string;
};

export default function Polaroid({ src, alt, caption, rotate, delay = 0, className = "" }: PolaroidProps) {
  const reduce = useReducedMotion();

  return (
    <motion.figure
      className={`bg-white p-2 pb-10 shadow-[0_8px_24px_rgba(41,40,44,0.18)] ${className}`}
      initial={reduce ? false : { opacity: 0, y: -40, rotate: rotate * 2 }}
      whileInView={{ opacity: 1, y: 0, rotate }}
      whileHover={reduce ? undefined : { rotate: 0, scale: 1.03 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ type: "spring", stiffness: 120, damping: 14, delay }}
    >
      <img src={src} alt={alt} className="aspect-[4/5] w-full object-cover" />
      <figcaption className="mt-2 px-1 font-marker text-sm text-[#29282c] md:text-base">
        {caption}
      </figcaption>
    </motion.figure>
  );
}