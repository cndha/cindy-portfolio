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
}

export default function Card({
  img,
  pretext,
  title,
  description,
  tags,
  linktext,
  href,
}: CardProps) {

  return (
    <div className="bg-[#596818] min-h-[300px] flex flex-col justify-between rounded-[30px] p-6">
      {img}
      <div>
        <p className="text-[16px] uppercase mb-2">{pretext}</p>
        <p className="text-white font-display text-[36px] leading-none mb-6">{title}</p>
        <p className="text-[#cde480] text-[18px] xl:text-[18px] mb-6 leading-[1.3] max-w-[50ch]">{description}</p>
        <TagList tags={tags} />
      </div>
      <div className="flex items-center">
        <a href={href} className="text-white mr-1 text-[18px]">{linktext}</a>
        <ArrowOut />
      </div>
    </div>
  )
}