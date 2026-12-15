type TagProps = {
  item: string;
};

export default function Tag({ item }: TagProps) {
  return (
    <li className="rounded-full px-4 py-1.5 text-[16px] border border-[#cde480] text-white">
      {item}
    </li>
  );
}