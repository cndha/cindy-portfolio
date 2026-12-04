type SectionHeadingProps = {
  title: string;
  tagline: string;
  size: number;          // cqw so the title fills the width
  color: string;
  taglineColor?: string;
};

export default function SectionHeading({
  title,
  tagline,
  size,
  color,
  taglineColor = "#ffffff",
}: SectionHeadingProps) {
  return (
    <div className="relative mb-[9cqw]">
      <h2
        className="relative z-10 whitespace-nowrap font-display leading-[0.8] tracking-[-0.04em]"
        style={{ fontSize: `${size}cqw`, color }}
      >
        {title}
      </h2>

      <div
        className="relative z-20"
        style={{
          backgroundColor: color,
          marginTop: `-${size * 0.3}cqw`,
        }}
      >
        <p
          className="text-center text-[4cqw]"
          style={{ color: taglineColor }}
        >
          {tagline}
        </p>
      </div>
    </div>
  );
}