// Utility to merge class names safely
export function cn(
  ...classNameParts: Array<string | undefined | null | false>
): string {
  return classNameParts.filter(Boolean).join(" ");
}


