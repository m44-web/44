import { z } from "zod";

/* -------------------------------------------------------------------------- */
/*  お問い合わせ                                                               */
/* -------------------------------------------------------------------------- */

export const contactSchema = z.object({
  customerType: z.enum(["individual", "business"], {
    message: "お客様区分を選択してください",
  }),
  companyName: z.string().optional(),
  name: z.string().min(1, "お名前を入力してください"),
  phone: z.string().optional(),
  email: z
    .string()
    .min(1, "メールアドレスを入力してください")
    .email("正しいメールアドレスを入力してください"),
  inquiryType: z.string().min(1, "お問い合わせ種別を選択してください"),
  message: z.string().min(1, "お問い合わせ内容を入力してください"),
});

export type ContactFormData = z.infer<typeof contactSchema>;

export const inquiryTypes = [
  "サービスについて",
  "法人アカウント・出品",
  "まとめて買取",
  "卸・在庫連携",
  "取引・トラブル",
  "その他",
] as const;

/* -------------------------------------------------------------------------- */
/*  出品（個人 / C2C）                                                          */
/* -------------------------------------------------------------------------- */

export const sellSchema = z.object({
  title: z
    .string()
    .min(1, "商品名を入力してください")
    .max(40, "商品名は40文字以内で入力してください"),
  category: z.string().min(1, "カテゴリーを選択してください"),
  condition: z.string().min(1, "商品の状態を選択してください"),
  description: z
    .string()
    .min(10, "商品説明は10文字以上で入力してください")
    .max(1000, "商品説明は1000文字以内で入力してください"),
  price: z.coerce
    .number({ message: "価格を入力してください" })
    .min(300, "価格は300円以上で設定してください")
    .max(9999999, "価格が高すぎます"),
  shippingPayer: z.enum(["seller", "buyer"], {
    message: "送料負担を選択してください",
  }),
});

export type SellFormData = z.infer<typeof sellSchema>;
