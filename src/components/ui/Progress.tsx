export default function Progress({ value, className }: { value: number; className?: string }) {
  const v = Math.max(0, Math.min(100, value));
  return (
    <div className={"w-full h-2 rounded-full bg-black/10 overflow-hidden " + (className || "")}> 
      <div className="h-full bg-[var(--accent)]" style={{ width: `${v}%` }} />
    </div>
  );
}


