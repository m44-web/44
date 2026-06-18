export const SITE_NAME = "LIT MARKET";
export const SITE_NAME_JA = "リット マーケット";
export const COMPANY_NAME = "合同会社LIT";
export const COMPANY_ADDRESS = "北海道札幌市中央区";
export const ANTIQUE_LICENSE = "北海道公安委員会 古物商許可 第123456789012号";
export const SITE_DESCRIPTION =
  "LIT MARKETは、古物商許可を持つ運営だからできる、個人も法人も使えるリユースマーケット。売る・買う・まとめて取引まで、安心して使えるC2C／B2B両対応のフリマEC。";
export const SITE_URL = "https://lit-market.jp";
export const SUPPORT_EMAIL = "support@lit-market.jp";

/** 取引にかかる手数料（参考値） */
export const FEES = {
  /** 個人出品の販売手数料 */
  c2cSellRate: 8,
  /** 法人出品の販売手数料 */
  b2bSellRate: 5,
  /** 振込手数料（円） */
  payout: 200,
} as const;
