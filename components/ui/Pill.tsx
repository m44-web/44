type PillTone = "neutral" | "accent" | "gold" | "danger" | "outline";

type PillProps = {
  children: React.ReactNode;
  tone?: PillTone;
  className?: string;
};

const tones: Record<PillTone, string> = {
  neutral: "bg-sub-bg text-text-secondary border border-border",
  accent: "bg-accent/15 text-accent border border-accent/30",
  gold: "bg-accent-2/15 text-accent-2 border border-accent-2/30",
  danger: "bg-danger/15 text-danger border border-danger/30",
  outline: "bg-transparent text-text-secondary border border-border",
};

/** 静的な小さなラベル（状態・タグ・区分表示用） */
export function Pill({ children, tone = "neutral", className = "" }: PillProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
