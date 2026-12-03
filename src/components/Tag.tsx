type TagProps = {
  item: string;
};

export default function Tag({ item }: TagProps) {
  return (
    <li className="rounded-full border border-white px-4 py-1.5 text-[16px] text-black">
      {item}
    </li>
  );
}