type SectionProps = {
  id: string;
  children: React.ReactNode;
  className?: string;
};

export default function Section({ id, children, className = "" }: SectionProps) {
  return (
    <section id={id} className={`px-6 py-10 ${className}`}>
      <div className="@container mx-auto max-w-6xl">{children}</div>
    </section>
  );
}