export const MenuIcon = () => <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
export const SortIcon = ({ dir }: { dir?: string }) => (
  <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 shrink-0">
    <path d="M8 3 4.5 7h7z" className={dir === "asc" ? "fill-ink" : "fill-line"} />
    <path d="M8 13 4.5 9h7z" className={dir === "desc" ? "fill-ink" : "fill-line"} />
  </svg>
)
