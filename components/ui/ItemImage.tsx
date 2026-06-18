type ItemImageProps = {
  gradient: [string, string];
  emoji: string;
  /** 商品名（装飾の透かし用） */
  label?: string;
  sold?: boolean;
  className?: string;
  /** 絵文字の大きさ */
  size?: "sm" | "md" | "lg";
};

const emojiSize = {
  sm: "text-4xl",
  md: "text-6xl",
  lg: "text-8xl",
};

/**
 * 実画像の代わりに、商品ごとのグラデーション + 絵文字で
 * プレースホルダーのサムネイルを描画する。
 */
export function ItemImage({
  gradient,
  emoji,
  sold = false,
  className = "",
  size = "md",
}: ItemImageProps) {
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden ${className}`}
      style={{
        backgroundImage: `linear-gradient(135deg, ${gradient[0]}, ${gradient[1]})`,
      }}
    >
      {/* subtle texture */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 30% 20%, rgba(255,255,255,0.35), transparent 45%)",
        }}
      />
      <span className={`relative drop-shadow-lg ${emojiSize[size]}`}>{emoji}</span>

      {sold && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/55">
          <span className="rounded-md border border-white/40 px-3 py-1 text-sm font-bold tracking-widest text-white">
            SOLD
          </span>
        </div>
      )}
    </div>
  );
}
