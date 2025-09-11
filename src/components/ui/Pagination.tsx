import Button from "./Button";

export default function Pagination({
  page,
  pageCount,
  onPageChange,
}: {
  page: number;
  pageCount: number;
  onPageChange: (p: number) => void;
}) {
  const prev = () => onPageChange(Math.max(1, page - 1));
  const next = () => onPageChange(Math.min(pageCount, page + 1));
  return (
    <div className="flex items-center gap-2">
      <Button variant="secondary" size="sm" onClick={prev} disabled={page <= 1}>
        Prev
      </Button>
      <span className="text-xs text-black/70 dark:text-white/70">
        Page {page} of {pageCount}
      </span>
      <Button variant="secondary" size="sm" onClick={next} disabled={page >= pageCount}>
        Next
      </Button>
    </div>
  );
}


