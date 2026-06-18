import type { ItemCondition } from "./conditions";

export type SellerType = "individual" | "business";
export type ItemStatus = "available" | "sold";
export type SortKey = "newest" | "popular" | "price-asc" | "price-desc";

export interface Seller {
  id: string;
  name: string;
  type: SellerType;
  /** 0–5 */
  rating: number;
  reviews: number;
  /** 本人確認済み（個人）／古物商許可確認済み（法人） */
  verified: boolean;
  /** 法人の古物商許可番号 */
  license?: string;
  location: string;
  joinedYear: number;
}

export interface Item {
  id: string;
  title: string;
  price: number;
  /** 参考価格・定価（割引表示用） */
  originalPrice?: number;
  category: string;
  condition: ItemCondition;
  status: ItemStatus;
  sellerType: SellerType;
  seller: Seller;
  description: string;
  tags: string[];
  brand?: string;
  likes: number;
  shipping: string;
  shippingPayer: "seller" | "buyer";
  location: string;
  /** 法人のまとめ売り在庫情報 */
  bulk?: { minQty: number; stock: number; unit: string };
  /** プレースホルダー画像のグラデーション */
  gradient: [string, string];
  emoji: string;
  createdDaysAgo: number;
}

const sellers: Record<string, Seller> = {
  yamada: {
    id: "yamada",
    name: "yamada_t",
    type: "individual",
    rating: 4.9,
    reviews: 132,
    verified: true,
    location: "東京都",
    joinedYear: 2022,
  },
  saki: {
    id: "saki",
    name: "saki.closet",
    type: "individual",
    rating: 4.8,
    reviews: 87,
    verified: true,
    location: "大阪府",
    joinedYear: 2023,
  },
  ken: {
    id: "ken",
    name: "ken_gadget",
    type: "individual",
    rating: 4.7,
    reviews: 54,
    verified: true,
    location: "福岡県",
    joinedYear: 2021,
  },
  reuse: {
    id: "reuse",
    name: "リユースファクトリー札幌",
    type: "business",
    rating: 4.9,
    reviews: 1842,
    verified: true,
    license: "北海道公安委員会 第123450001234号",
    location: "北海道札幌市",
    joinedYear: 2019,
  },
  brandoff: {
    id: "brandoff",
    name: "ブランドリセール東京",
    type: "business",
    rating: 4.95,
    reviews: 3201,
    verified: true,
    license: "東京都公安委員会 第301050009876号",
    location: "東京都中央区",
    joinedYear: 2018,
  },
  techtrade: {
    id: "techtrade",
    name: "テックトレード商會",
    type: "business",
    rating: 4.85,
    reviews: 980,
    verified: true,
    license: "大阪府公安委員会 第621010005555号",
    location: "大阪府大阪市",
    joinedYear: 2020,
  },
};

export const items: Item[] = [
  {
    id: "lit-1001",
    title: "Apple iPhone 14 Pro 256GB SIMフリー ディープパープル",
    price: 98000,
    originalPrice: 149800,
    category: "electronics",
    condition: "like-new",
    status: "available",
    sellerType: "individual",
    seller: sellers.ken,
    description:
      "1年ほど使用しました。常にケースとフィルムを使用していたため目立った傷はありません。バッテリー最大容量91%。付属品は箱・ケーブルが揃っています。動作確認済み、初期化のうえ発送します。",
    tags: ["iPhone", "Apple", "SIMフリー"],
    brand: "Apple",
    likes: 248,
    shipping: "らくらく便（匿名配送）",
    shippingPayer: "seller",
    location: "福岡県",
    gradient: ["#7C3AED", "#0EA5E9"],
    emoji: "📱",
    createdDaysAgo: 1,
  },
  {
    id: "lit-1002",
    title: "ルイ・ヴィトン モノグラム スピーディ25 ハンドバッグ 鑑定済",
    price: 78000,
    originalPrice: 180000,
    category: "luxury",
    condition: "good",
    status: "available",
    sellerType: "business",
    seller: sellers.brandoff,
    description:
      "専門鑑定士による真贋鑑定済みの正規品です。角スレ・内側に若干の使用感がありますが、全体的に良好なコンディション。古物商許可に基づき適正に仕入れた商品です。安心してお求めいただけます。",
    tags: ["ヴィトン", "ブランドバッグ", "鑑定済"],
    brand: "LOUIS VUITTON",
    likes: 412,
    shipping: "宅配便（送料無料）",
    shippingPayer: "seller",
    location: "東京都中央区",
    gradient: ["#F5B544", "#92400E"],
    emoji: "👜",
    createdDaysAgo: 2,
  },
  {
    id: "lit-1003",
    title: "ナイキ エアジョーダン1 ハイ OG 27.5cm 中古美品",
    price: 21800,
    originalPrice: 35000,
    category: "fashion",
    condition: "good",
    status: "available",
    sellerType: "individual",
    seller: sellers.yamada,
    description:
      "数回着用した美品です。ソールの減りも少なく、まだまだ履いていただけます。箱付き。自宅保管品にご理解いただける方のみお願いします。",
    tags: ["スニーカー", "NIKE", "ジョーダン"],
    brand: "NIKE",
    likes: 156,
    shipping: "宅配便（着払い）",
    shippingPayer: "buyer",
    location: "東京都",
    gradient: ["#EF4444", "#1F2937"],
    emoji: "👟",
    createdDaysAgo: 3,
  },
  {
    id: "lit-1004",
    title: "【法人出品】事務用オフィスチェア 中古 まとめ売り 20脚〜",
    price: 4800,
    originalPrice: 24000,
    category: "business",
    condition: "fair",
    status: "available",
    sellerType: "business",
    seller: sellers.reuse,
    description:
      "オフィス移転に伴う買取品です。クリーニング・動作確認済み。20脚以上からの法人向けまとめ売り価格（1脚あたり）。在庫120脚。請求書払い・配送手配も承ります。詳細はお問い合わせください。",
    tags: ["オフィス家具", "まとめ売り", "法人向け"],
    likes: 38,
    shipping: "チャーター便（要見積）",
    shippingPayer: "buyer",
    location: "北海道札幌市",
    bulk: { minQty: 20, stock: 120, unit: "脚" },
    gradient: ["#64748B", "#0F172A"],
    emoji: "🪑",
    createdDaysAgo: 4,
  },
  {
    id: "lit-1005",
    title: "PlayStation 5 本体 CFI-2000 ディスクドライブ搭載モデル",
    price: 52000,
    originalPrice: 66980,
    category: "hobby",
    condition: "like-new",
    status: "available",
    sellerType: "individual",
    seller: sellers.ken,
    description:
      "新型の軽量モデルです。動作確認のみで数時間使用。コントローラー1台、ケーブル類すべて揃っています。喫煙者・ペットなしの環境で保管していました。",
    tags: ["PS5", "ゲーム機", "SONY"],
    brand: "SONY",
    likes: 320,
    shipping: "らくらく便（匿名配送）",
    shippingPayer: "seller",
    location: "福岡県",
    gradient: ["#0EA5E9", "#1E3A8A"],
    emoji: "🎮",
    createdDaysAgo: 1,
  },
  {
    id: "lit-1006",
    title: "無印良品 オーク材 ローテーブル 幅110cm 北欧風",
    price: 9800,
    category: "home",
    condition: "good",
    status: "available",
    sellerType: "individual",
    seller: sellers.saki,
    description:
      "引っ越しのため出品します。天板に小傷はありますが目立ちません。シンプルで合わせやすいデザインです。直接引き取り歓迎（大阪市内）。",
    tags: ["無印良品", "テーブル", "家具"],
    brand: "無印良品",
    likes: 64,
    shipping: "宅配便（着払い）",
    shippingPayer: "buyer",
    location: "大阪府",
    gradient: ["#10B981", "#065F46"],
    emoji: "🛋️",
    createdDaysAgo: 5,
  },
  {
    id: "lit-1007",
    title: "ロレックス サブマリーナ デイト 116610LN 付属品完備 OH済",
    price: 1680000,
    originalPrice: 1950000,
    category: "luxury",
    condition: "good",
    status: "available",
    sellerType: "business",
    seller: sellers.brandoff,
    description:
      "ギャランティ・箱・コマ完備。オーバーホール済みで精度良好です。専門鑑定士が真贋を確認した正規品。古物商許可に基づく適正取引、保証書をお付けします。高額商品のため本人確認後の取引となります。",
    tags: ["ロレックス", "腕時計", "鑑定済"],
    brand: "ROLEX",
    likes: 689,
    shipping: "対面取引・本人確認あり",
    shippingPayer: "seller",
    location: "東京都中央区",
    gradient: ["#1F2937", "#F5B544"],
    emoji: "⌚",
    createdDaysAgo: 6,
  },
  {
    id: "lit-1008",
    title: "ダイソン V8 コードレス掃除機 動作品 アタッチメント付き",
    price: 14800,
    originalPrice: 49800,
    category: "electronics",
    condition: "fair",
    status: "available",
    sellerType: "business",
    seller: sellers.techtrade,
    description:
      "整備済みの中古品です。バッテリー交換済みで吸引力良好。各種アタッチメント付属。30日間の初期不良保証付き。法人による品質管理済み商品です。",
    tags: ["ダイソン", "掃除機", "保証付"],
    brand: "Dyson",
    likes: 92,
    shipping: "宅配便（送料無料）",
    shippingPayer: "seller",
    location: "大阪府大阪市",
    gradient: ["#A855F7", "#0EA5E9"],
    emoji: "🌀",
    createdDaysAgo: 2,
  },
  {
    id: "lit-1009",
    title: "スノーピーク アメニティドーム M テント アウトドア 中古",
    price: 18500,
    originalPrice: 35200,
    category: "outdoor",
    condition: "good",
    status: "available",
    sellerType: "individual",
    seller: sellers.yamada,
    description:
      "5回ほど使用しました。設営・撤収しやすい入門モデル。目立った破れや汚れはなく、乾燥・メンテナンス後に保管しています。付属品一式揃っています。",
    tags: ["スノーピーク", "テント", "キャンプ"],
    brand: "snow peak",
    likes: 73,
    shipping: "宅配便（着払い）",
    shippingPayer: "buyer",
    location: "東京都",
    gradient: ["#22C55E", "#14532D"],
    emoji: "⛺",
    createdDaysAgo: 7,
  },
  {
    id: "lit-1010",
    title: "シャネル マトラッセ チェーンウォレット ラムスキン 黒",
    price: 248000,
    originalPrice: 420000,
    category: "luxury",
    condition: "like-new",
    status: "sold",
    sellerType: "business",
    seller: sellers.brandoff,
    description:
      "未使用に近い極美品。シリアルシール・ギャランティカードあり。専門鑑定済みの正規品です。",
    tags: ["シャネル", "財布", "鑑定済"],
    brand: "CHANEL",
    likes: 534,
    shipping: "宅配便（送料無料）",
    shippingPayer: "seller",
    location: "東京都中央区",
    gradient: ["#111827", "#9CA3AF"],
    emoji: "👛",
    createdDaysAgo: 10,
  },
  {
    id: "lit-1011",
    title: "【法人】中古ノートPC ThinkPad 整備済 10台セット 業務用",
    price: 28000,
    originalPrice: 60000,
    category: "business",
    condition: "good",
    status: "available",
    sellerType: "business",
    seller: sellers.techtrade,
    description:
      "リース上がりのThinkPadを整備した法人向けセット商品（1台あたり）。SSD換装・データ完全消去・Windows再インストール済み。10台単位での販売、最大80台まで在庫あり。請求書払い対応。",
    tags: ["ノートPC", "業務用", "まとめ売り"],
    brand: "Lenovo",
    likes: 47,
    shipping: "宅配便（要相談）",
    shippingPayer: "seller",
    location: "大阪府大阪市",
    bulk: { minQty: 10, stock: 80, unit: "台" },
    gradient: ["#0EA5E9", "#0F172A"],
    emoji: "💻",
    createdDaysAgo: 3,
  },
  {
    id: "lit-1012",
    title: "BURBERRY ステンカラーコート ノバチェック ライナー付 M",
    price: 32000,
    originalPrice: 88000,
    category: "fashion",
    condition: "good",
    status: "available",
    sellerType: "business",
    seller: sellers.reuse,
    description:
      "クリーニング済みの中古品です。ライナー取り外し可能で3シーズン使えます。古物商許可に基づく適正仕入れ品、真贋確認済み。サイズM相当。",
    tags: ["バーバリー", "コート", "アウター"],
    brand: "BURBERRY",
    likes: 118,
    shipping: "宅配便（送料無料）",
    shippingPayer: "seller",
    location: "北海道札幌市",
    gradient: ["#D97706", "#1F2937"],
    emoji: "🧥",
    createdDaysAgo: 4,
  },
  {
    id: "lit-1013",
    title: "リカちゃん ＆ シルバニアファミリー まとめ売り 大量セット",
    price: 6800,
    category: "kids",
    condition: "fair",
    status: "available",
    sellerType: "individual",
    seller: sellers.saki,
    description:
      "子どもが遊んでいたものです。人形・小物・お家など大量セット。使用感はありますが、まだまだ遊べます。状態にご理解いただける方へ。",
    tags: ["おもちゃ", "まとめ売り", "シルバニア"],
    likes: 41,
    shipping: "宅配便（着払い）",
    shippingPayer: "buyer",
    location: "大阪府",
    gradient: ["#FB7185", "#F59E0B"],
    emoji: "🧸",
    createdDaysAgo: 8,
  },
  {
    id: "lit-1014",
    title: "SONY α7 III ボディ ミラーレス一眼 シャッター数少",
    price: 118000,
    originalPrice: 229000,
    category: "electronics",
    condition: "good",
    status: "available",
    sellerType: "individual",
    seller: sellers.ken,
    description:
      "趣味で使用していました。シャッター回数は約8,000回と少なめ。バッテリー2個、チャージャー、元箱付き。動作快調です。",
    tags: ["カメラ", "SONY", "ミラーレス"],
    brand: "SONY",
    likes: 207,
    shipping: "らくらく便（匿名配送）",
    shippingPayer: "seller",
    location: "福岡県",
    gradient: ["#1E293B", "#16E0A3"],
    emoji: "📷",
    createdDaysAgo: 2,
  },
  {
    id: "lit-1015",
    title: "イケア KALLAX シェルフ 4×4 ホワイト 収納棚",
    price: 5500,
    originalPrice: 11990,
    category: "home",
    condition: "fair",
    status: "available",
    sellerType: "individual",
    seller: sellers.saki,
    description:
      "5年ほど使用しました。一部に小傷がありますが安定して使えます。分解してお渡しできます。札幌市内の方は直接引き取り歓迎。",
    tags: ["IKEA", "収納", "棚"],
    brand: "IKEA",
    likes: 29,
    shipping: "宅配便（着払い）",
    shippingPayer: "buyer",
    location: "北海道札幌市",
    gradient: ["#0EA5E9", "#10B981"],
    emoji: "🗄️",
    createdDaysAgo: 9,
  },
  {
    id: "lit-1016",
    title: "任天堂 Switch 有機ELモデル ホワイト 美品 箱付き",
    price: 31000,
    originalPrice: 37980,
    category: "hobby",
    condition: "like-new",
    status: "available",
    sellerType: "business",
    seller: sellers.reuse,
    description:
      "買取品を整備した美品です。本体クリーニング・動作確認済み。Joy-Conのドリフトもなく良好。30日保証付き。安心の法人出品。",
    tags: ["Switch", "任天堂", "保証付"],
    brand: "Nintendo",
    likes: 276,
    shipping: "宅配便（送料無料）",
    shippingPayer: "seller",
    location: "北海道札幌市",
    gradient: ["#EF4444", "#0EA5E9"],
    emoji: "🕹️",
    createdDaysAgo: 1,
  },
  {
    id: "lit-1017",
    title: "パタゴニア レトロX フリースジャケット S ベージュ",
    price: 16800,
    originalPrice: 33000,
    category: "outdoor",
    condition: "good",
    status: "available",
    sellerType: "individual",
    seller: sellers.yamada,
    description:
      "2シーズン着用しました。毛玉や色あせも少なく良好な状態です。人気カラーで入手しづらいモデルです。",
    tags: ["パタゴニア", "フリース", "アウター"],
    brand: "patagonia",
    likes: 134,
    shipping: "らくらく便（匿名配送）",
    shippingPayer: "seller",
    location: "東京都",
    gradient: ["#D6BC8A", "#78350F"],
    emoji: "🧥",
    createdDaysAgo: 5,
  },
  {
    id: "lit-1018",
    title: "【法人】アパレル在庫処分 レディース 福袋 100点セット",
    price: 35000,
    originalPrice: 200000,
    category: "business",
    condition: "new",
    status: "available",
    sellerType: "business",
    seller: sellers.techtrade,
    description:
      "アパレルメーカーの新品在庫処分品です。レディースを中心に100点のアソートセット。検品済み・タグ付き新品。小売・催事向けの仕入れに。1セットあたりの価格、在庫15セット。",
    tags: ["アパレル", "在庫処分", "仕入れ"],
    likes: 58,
    shipping: "宅配便（要相談）",
    shippingPayer: "buyer",
    location: "大阪府大阪市",
    bulk: { minQty: 1, stock: 15, unit: "セット" },
    gradient: ["#EC4899", "#7C3AED"],
    emoji: "👗",
    createdDaysAgo: 3,
  },
  {
    id: "lit-1019",
    title: "エルメス ガーデンパーティ PM トートバッグ ネゴンダ 鑑定済",
    price: 218000,
    originalPrice: 380000,
    category: "luxury",
    condition: "good",
    status: "available",
    sellerType: "business",
    seller: sellers.brandoff,
    description:
      "人気のトートバッグです。型崩れもなく実用的にお使いいただけます。専門鑑定済みの正規品、古物商許可に基づく適正取引です。",
    tags: ["エルメス", "トート", "鑑定済"],
    brand: "HERMÈS",
    likes: 301,
    shipping: "宅配便（送料無料）",
    shippingPayer: "seller",
    location: "東京都中央区",
    gradient: ["#F5B544", "#7C2D12"],
    emoji: "👜",
    createdDaysAgo: 6,
  },
  {
    id: "lit-1020",
    title: "マキタ 充電式インパクトドライバ 18V 中古 動作品 業務用",
    price: 9800,
    originalPrice: 28000,
    category: "business",
    condition: "fair",
    status: "available",
    sellerType: "business",
    seller: sellers.reuse,
    description:
      "現場で使用されていた中古品です。動作確認済み、バッテリー2個付き。プロ向け工具を整備して販売しています。まとめ買いのご相談も承ります。",
    tags: ["電動工具", "マキタ", "業務用"],
    brand: "makita",
    likes: 45,
    shipping: "宅配便（送料無料）",
    shippingPayer: "seller",
    location: "北海道札幌市",
    gradient: ["#0EA5E9", "#0F172A"],
    emoji: "🔧",
    createdDaysAgo: 4,
  },
  {
    id: "lit-1021",
    title: "村上春樹 文庫本 まとめて30冊セット 小説 中古",
    price: 3200,
    category: "hobby",
    condition: "fair",
    status: "available",
    sellerType: "individual",
    seller: sellers.saki,
    description:
      "読み終えた文庫本のまとめ売りです。日焼けや使用感がある本も含みます。バラ売り不可。まとめてお得です。",
    tags: ["本", "小説", "まとめ売り"],
    likes: 22,
    shipping: "宅配便（着払い）",
    shippingPayer: "buyer",
    location: "大阪府",
    gradient: ["#8B5CF6", "#1E293B"],
    emoji: "📚",
    createdDaysAgo: 11,
  },
  {
    id: "lit-1022",
    title: "Apple MacBook Air M2 13インチ 8GB/256GB 美品 充放電少",
    price: 108000,
    originalPrice: 164800,
    category: "electronics",
    condition: "like-new",
    status: "available",
    sellerType: "individual",
    seller: sellers.ken,
    description:
      "サブ機として使用していた美品です。充放電回数42回とほぼ未使用に近い状態。傷もなく、元箱・充電器付き。初期化して発送します。",
    tags: ["MacBook", "Apple", "ノートPC"],
    brand: "Apple",
    likes: 289,
    shipping: "らくらく便（匿名配送）",
    shippingPayer: "seller",
    location: "福岡県",
    gradient: ["#9CA3AF", "#1F2937"],
    emoji: "💻",
    createdDaysAgo: 1,
  },
];

export function getItemById(id: string): Item | undefined {
  return items.find((i) => i.id === id);
}

export function getRelatedItems(item: Item, limit = 4): Item[] {
  return items
    .filter((i) => i.id !== item.id && i.category === item.category)
    .concat(items.filter((i) => i.id !== item.id && i.category !== item.category))
    .filter((i) => i.status === "available")
    .slice(0, limit);
}

export function getFeaturedItems(limit = 8): Item[] {
  return [...items]
    .filter((i) => i.status === "available")
    .sort((a, b) => b.likes - a.likes)
    .slice(0, limit);
}

export function getNewArrivals(limit = 8): Item[] {
  return [...items]
    .filter((i) => i.status === "available")
    .sort((a, b) => a.createdDaysAgo - b.createdDaysAgo)
    .slice(0, limit);
}

export interface ItemFilter {
  q?: string;
  category?: string;
  condition?: ItemCondition;
  seller?: SellerType;
  minPrice?: number;
  maxPrice?: number;
  sort?: SortKey;
  includeSold?: boolean;
}

export function filterAndSortItems(filter: ItemFilter): Item[] {
  let result = items.slice();

  if (!filter.includeSold) {
    // keep sold visible but ranked last; do not hide by default
  }

  if (filter.q) {
    const q = filter.q.toLowerCase();
    result = result.filter(
      (i) =>
        i.title.toLowerCase().includes(q) ||
        i.tags.some((t) => t.toLowerCase().includes(q)) ||
        (i.brand?.toLowerCase().includes(q) ?? false)
    );
  }
  if (filter.category) {
    result = result.filter((i) => i.category === filter.category);
  }
  if (filter.condition) {
    result = result.filter((i) => i.condition === filter.condition);
  }
  if (filter.seller) {
    result = result.filter((i) => i.sellerType === filter.seller);
  }
  if (typeof filter.minPrice === "number") {
    result = result.filter((i) => i.price >= filter.minPrice!);
  }
  if (typeof filter.maxPrice === "number") {
    result = result.filter((i) => i.price <= filter.maxPrice!);
  }

  const sort = filter.sort ?? "newest";
  result.sort((a, b) => {
    // available first, sold last — always
    if (a.status !== b.status) return a.status === "available" ? -1 : 1;
    switch (sort) {
      case "price-asc":
        return a.price - b.price;
      case "price-desc":
        return b.price - a.price;
      case "popular":
        return b.likes - a.likes;
      case "newest":
      default:
        return a.createdDaysAgo - b.createdDaysAgo;
    }
  });

  return result;
}
