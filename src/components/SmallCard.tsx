import TagList from "./TagList"
import ArrowOut from "../assets/icons/ExternalLink"

type SmallCardProps = {
  img: string;
  pretext: string;
  title: string;
  description: string;
  tags: string;
  linktext: string;
}

export default function SmallCard({
  img,
  pretext,
  title,
  description,
  tags,
  linktext,
}: SmallCardProps) {

  return (
    <div className="bg-[#00945b] min-h-[300px] flex flex-col justify-between rounded-[30px] p-6">
      {img}
      <div>
        <p className="text-[14px] uppercase mb-2">{pretext}</p>
        <p className="text-white font-display text-[36px] leading-none mb-6">{title}</p>
        <p className="text-[18px] xl:text-[18px] mb-6 leading-[1.3]">{description}</p>
        <TagList tags={tags} />
      </div>
      <div className="flex items-center">
        <a href="/" className="text-white mr-1 text-[18px]">{linktext}</a>
        <ArrowOut />
      </div>
    </div>
  )
}