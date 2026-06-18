export interface Category {
  slug: string;
  name: string;
  emoji: string;
  /** placeholder / accent gradient */
  gradient: [string, string];
  /** 出品数（参考） */
  count: number;
}

export const categories: Category[] = [
  { slug: "fashion", name: "ファッション", emoji: "👕", gradient: ["#6366F1", "#A855F7"], count: 12840 },
  { slug: "electronics", name: "家電・スマホ", emoji: "📱", gradient: ["#0EA5E9", "#16E0A3"], count: 9620 },
  { slug: "luxury", name: "ブランド・時計", emoji: "⌚", gradient: ["#F5B544", "#DC9A26"], count: 4310 },
  { slug: "hobby", name: "ホビー・ゲーム", emoji: "🎮", gradient: ["#EC4899", "#8B5CF6"], count: 7280 },
  { slug: "home", name: "家具・インテリア", emoji: "🛋️", gradient: ["#10B981", "#0EA5E9"], count: 5170 },
  { slug: "outdoor", name: "スポーツ・アウトドア", emoji: "⛺", gradient: ["#22C55E", "#84CC16"], count: 3940 },
  { slug: "kids", name: "ベビー・キッズ", emoji: "🧸", gradient: ["#FB7185", "#F59E0B"], count: 4620 },
  { slug: "business", name: "法人・業務用", emoji: "🏭", gradient: ["#64748B", "#F5B544"], count: 2150 },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
