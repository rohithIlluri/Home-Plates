import { cn } from "@/lib/cn";

export default function Avatar({ src, name, size = 32, className }: { src?: string; name?: string; size?: number; className?: string }) {
  const initials = (name || "?")
    .split(" ")
    .map((p) => p[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
  const s = { width: size, height: size } as const;
  if (src) {
    return (
      <img
        src={src}
        alt={name || "avatar"}
        style={s}
        className={cn("rounded-full object-cover border border-black/10", className)}
      />
    );
  }
  return (
    <div style={s} className={cn("rounded-full border border-black/10 bg-white/60 dark:bg-white/10 flex items-center justify-center text-xs", className)}>
      {initials}
    </div>
  );
}


