import Tag from "./Tag";

type TagListProps = {
  tags: string;
};

export default function TagList({ tags }: TagListProps) {
  const tagArray = tags
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);

  return (
    <ul className="flex flex-wrap gap-2 pb-4" >
      {tagArray.map((tag) => (
        <Tag 
          key={tag} 
          item={tag} 
        />
      ))}
    </ul>
  );
}