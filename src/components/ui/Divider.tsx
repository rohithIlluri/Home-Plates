export default function Divider({ vertical = false, className = "" }: { vertical?: boolean; className?: string }) {
  if (vertical) return <span className={"w-px h-5 bg-black/10 dark:bg-white/10 inline-block " + className} />;
  return <div className={"h-px w-full bg-black/10 dark:bg-white/10 " + className} />;
}


