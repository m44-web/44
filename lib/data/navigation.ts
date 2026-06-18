export const navLinks = [
  { href: "/items", label: "さがす" },
  { href: "/sell", label: "出品する" },
  { href: "/business", label: "法人のお客様" },
  { href: "/guide", label: "ご利用ガイド" },
] as const;

export const footerNav = [
  {
    heading: "マーケット",
    links: [
      { href: "/items", label: "商品をさがす" },
      { href: "/sell", label: "出品する" },
      { href: "/items?seller=business", label: "法人の出品" },
      { href: "/items?sort=popular", label: "人気の商品" },
    ],
  },
  {
    heading: "法人のお客様",
    links: [
      { href: "/business", label: "法人向けサービス" },
      { href: "/business#bulk", label: "まとめて買取" },
      { href: "/business#wholesale", label: "卸・在庫連携" },
      { href: "/contact", label: "法人のお問い合わせ" },
    ],
  },
  {
    heading: "サポート",
    links: [
      { href: "/guide", label: "ご利用ガイド" },
      { href: "/guide#safety", label: "あんしん・安全への取り組み" },
      { href: "/guide#fees", label: "手数料について" },
      { href: "/contact", label: "お問い合わせ" },
    ],
  },
] as const;
