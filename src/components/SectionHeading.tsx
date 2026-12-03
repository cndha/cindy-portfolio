type SectionHeadingProps = {
  title: string;
  description: string;
}

export default function SectionHeading({
  title,
  description,
}: SectionHeadingProps ) {
  return (
    <div className="mb-10">
      <h2 className="font-display text-[36px] leading-[1.1] mb-2"> 
        {title}
      </h2>
      <p className="text-[18px] w-[90%] leading-[1.3]">
        {description}
      </p>
    </div>
  )
}