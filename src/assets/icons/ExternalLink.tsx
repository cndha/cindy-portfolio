type ArrowOutProps = { className?: string };

export default function ArrowOut({ className = "h-5 w-5 cursor-pointer" }: ArrowOutProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M5 19 19 5" />
      <path d="M9 5h10v10" /> 
    </svg>
  );
}