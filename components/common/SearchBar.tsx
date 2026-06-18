type SearchBarProps = {
  className?: string;
  autoFocus?: boolean;
};

/**
 * ネイティブ GET フォーム。送信すると /items?q=... へ遷移する。
 * JS なしでも動作する。
 */
export function SearchBar({ className = "", autoFocus = false }: SearchBarProps) {
  return (
    <form action="/items" method="get" className={`relative w-full ${className}`}>
      <input
        type="search"
        name="q"
        // eslint-disable-next-line jsx-a11y/no-autofocus
        autoFocus={autoFocus}
        placeholder="なにをお探しですか？（例：iPhone、ヴィトン、業務用）"
        aria-label="商品を検索"
        className="w-full rounded-full border border-border bg-sub-bg py-2.5 pl-11 pr-4 text-sm text-text-primary placeholder:text-text-secondary/60 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
      />
      <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="7" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
      </span>
    </form>
  );
}
