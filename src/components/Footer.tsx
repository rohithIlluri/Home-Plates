export default function Footer() {
  return (
    <footer className="w-full p-4 mt-10">
      <div className="max-w-5xl mx-auto rounded-xl border border-black/10 bg-white/40 dark:bg-white/5 backdrop-blur-md text-xs text-black/60 dark:text-white/60 px-4 py-2 border-t border-[var(--accent)]/30">
        © {new Date().getFullYear()} PlateShare
      </div>
    </footer>
  );
}


