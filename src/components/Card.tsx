import TagList from "./TagList"
import ArrowOut from "../assets/icons/ExternalLink"

type CardProps = {
  img: string;
  pretext: string;
  title: string;
  description: string;
  tags: string;
  linktext: string;
  href: string;
  featured?: boolean;
}

export default function Card({
  img,
  pretext,
  title,
  description,
  tags,
  linktext,
  href,
  featured,
}: CardProps) {

  return (
    <div className={`flex flex-col rounded-[30px] bg-[#596818] p-6 p-6 ${featured ? "lg:grid lg:grid-cols-2 lg:items-center lg:gap-12 lg:p-10" : ""}`}>
      {img && (
        <div className="mb-6 overflow-hidden rounded-2xl ring-1 ring-black/40 lg:mb-0">
          <img
            src={img}
            className={`w-full object-cover object-top ${featured ? "aspect-[16/10] lg:aspect-auto lg:h-[340px]" : "aspect-[16/10]"} grayscale-[60%] mix-blend-multiply opacity-95 transition duration-500 group-hover:grayscale-0 group-hover:mix-blend-normal group-hover:opacity-100`}
          />
        </div>
      )}


      <div className={`flex flex-1 flex-col mt-2 ${featured ? "lg:mt-0 lg:pr-8" : "lg:mt-8"}`}>
        <p className="text-[16px] uppercase mb-4">{pretext}</p>
        <p className="text-white font-display text-[36px] leading-none mb-6">{title}</p>
        <p className="text-[#cde480] text-[18px] xl:text-[18px] mb-6 leading-[1.3] max-w-[50ch]">{description}</p>

        <div className="mt-auto">
          <TagList tags={tags} />
          <a href={href} className="mt-6 inline-flex items-center gap-1 text-[18px] text-white">
            {linktext} <ArrowOut />
          </a>
        </div>
      </div>

    </div>
  )
}