const points: { title: string; body: string; icon: React.ReactNode }[] = [
  {
    title: "代金はLITがお預かり",
    body: "購入代金はLITがエスクローでお預かりし、商品の受取確認後に出品者へお支払い。安心して取引いただけます。",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
        <rect x="3" y="6" width="18" height="13" rx="2" />
        <path d="M3 10h18" />
      </svg>
    ),
  },
  {
    title: "古物商に基づく適正流通",
    body: "古物商許可をもつLITが運営。法人出品は許可番号を確認し、適正に流通する商品のみを掲載しています。",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
        <path d="M12 2l8 3v6c0 5-3.4 8.5-8 11-4.6-2.5-8-6-8-11V5z" />
        <polyline points="9 12 11.5 14.5 16 9.5" />
      </svg>
    ),
  },
  {
    title: "あんしん補償",
    body: "「商品が届かない」「説明と大きく違う」といった万一のトラブルには、あんしん補償でサポートします。",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 8v4l2.5 2.5" />
      </svg>
    ),
  },
];

export function SafetyInfo() {
  return (
    <div className="rounded-2xl border border-border bg-card-bg p-6">
      <h2 className="mb-5 text-lg font-bold text-text-primary">あんしん取引</h2>
      <div className="grid gap-5 sm:grid-cols-3">
        {points.map((p) => (
          <div key={p.title} className="flex flex-col gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/15 text-accent">
              {p.icon}
            </span>
            <h3 className="text-sm font-semibold text-text-primary">{p.title}</h3>
            <p className="text-xs leading-relaxed text-text-secondary">{p.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
