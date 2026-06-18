"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { sellSchema, type SellFormData } from "@/lib/validations";
import type { z } from "zod";
import { categories } from "@/lib/data/categories";
import { conditions } from "@/lib/data/conditions";
import { FEES } from "@/lib/constants";
import { formatPrice } from "@/lib/format";
import { Button } from "@/components/ui/Button";

const inputClasses =
  "w-full rounded-lg border border-border bg-sub-bg px-4 py-3 text-text-primary placeholder:text-text-secondary/50 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent transition-colors";
const labelClasses = "block text-sm font-medium text-text-primary mb-2";
const errorClasses = "text-danger text-sm mt-1";

// zodResolver の入力型（price は coerce 前のため number 確定ではない）
type SellFormInput = z.input<typeof sellSchema>;

export function SellForm() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<SellFormInput, unknown, SellFormData>({
    resolver: zodResolver(sellSchema),
    defaultValues: {
      title: "",
      category: "",
      condition: "",
      description: "",
      shippingPayer: "seller",
    },
  });

  const onSubmit = async (_data: SellFormData) => {
    // デモ：実際のAPIには送信せず、送信中の体験のみ再現
    await new Promise((resolve) => setTimeout(resolve, 800));
    setSubmitted(true);
  };

  const handleReset = () => {
    reset();
    setSubmitted(false);
  };

  // 手取りプレビュー（NaNはガード）
  const rawPrice = Number(watch("price"));
  const price = Number.isFinite(rawPrice) && rawPrice > 0 ? rawPrice : 0;
  const sellingFee = Math.floor((price * FEES.c2cSellRate) / 100);
  const payout = price > 0 ? FEES.payout : 0;
  const proceeds = Math.max(0, price - sellingFee - payout);

  if (submitted) {
    return (
      <div className="mx-auto max-w-2xl rounded-2xl border border-accent/20 bg-card-bg p-10 text-center gradient-border">
        <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full bg-accent/10 text-accent">
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
        </div>
        <h2 className="mb-3 text-2xl font-bold text-text-primary">
          出品が完了しました（デモ）
        </h2>
        <p className="mx-auto mb-8 max-w-md text-text-secondary">
          こちらはデモ画面です。実際の出品は行われていません。本人確認が完了すると、売上金のお受け取りが可能になります。
        </p>
        <Button type="button" variant="outline" onClick={handleReset}>
          続けて出品する
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[1fr_320px]"
    >
      {/* メインカラム */}
      <div className="space-y-6 rounded-2xl border border-border bg-card-bg p-6 sm:p-8">
        {/* 写真アップロード（装飾プレースホルダー） */}
        <div>
          <span className={labelClasses}>商品の写真</span>
          <div
            role="button"
            tabIndex={0}
            aria-label="写真を追加（最大10枚）"
            className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border bg-sub-bg/50 px-6 py-10 text-center transition-colors hover:border-accent/50 hover:bg-accent/5"
          >
            <span className="text-4xl" aria-hidden="true">
              📷
            </span>
            <span className="font-medium text-text-primary">
              写真を追加 (最大10枚)
            </span>
            <span className="text-sm text-text-secondary">
              タップまたはドラッグ＆ドロップで追加できます
            </span>
          </div>
        </div>

        {/* 商品名 */}
        <div>
          <label htmlFor="title" className={labelClasses}>
            商品名 <span className="text-danger">*</span>
          </label>
          <input
            id="title"
            type="text"
            placeholder="例：（美品）ワイヤレスイヤホン"
            className={inputClasses}
            {...register("title")}
          />
          {errors.title && <p className={errorClasses}>{errors.title.message}</p>}
        </div>

        {/* カテゴリー / 状態 */}
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="category" className={labelClasses}>
              カテゴリー <span className="text-danger">*</span>
            </label>
            <select
              id="category"
              defaultValue=""
              className={`${inputClasses} cursor-pointer appearance-none`}
              {...register("category")}
            >
              <option value="" disabled>
                選択してください
              </option>
              {categories.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.emoji} {c.name}
                </option>
              ))}
            </select>
            {errors.category && (
              <p className={errorClasses}>{errors.category.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="condition" className={labelClasses}>
              商品の状態 <span className="text-danger">*</span>
            </label>
            <select
              id="condition"
              defaultValue=""
              className={`${inputClasses} cursor-pointer appearance-none`}
              {...register("condition")}
            >
              <option value="" disabled>
                選択してください
              </option>
              {conditions.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
            {errors.condition && (
              <p className={errorClasses}>{errors.condition.message}</p>
            )}
          </div>
        </div>

        {/* 商品説明 */}
        <div>
          <label htmlFor="description" className={labelClasses}>
            商品説明 <span className="text-danger">*</span>
          </label>
          <textarea
            id="description"
            rows={5}
            placeholder="色・サイズ・購入時期・使用状況・付属品など、できるだけ詳しくご記入ください。"
            className={`${inputClasses} resize-vertical`}
            {...register("description")}
          />
          {errors.description && (
            <p className={errorClasses}>{errors.description.message}</p>
          )}
        </div>

        {/* 価格 / 送料負担 */}
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="price" className={labelClasses}>
              販売価格 <span className="text-danger">*</span>
            </label>
            <div className="relative">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary">
                ¥
              </span>
              <input
                id="price"
                type="number"
                inputMode="numeric"
                min={300}
                placeholder="300"
                className={`${inputClasses} pl-8`}
                {...register("price")}
              />
            </div>
            {errors.price && (
              <p className={errorClasses}>{errors.price.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="shippingPayer" className={labelClasses}>
              送料の負担 <span className="text-danger">*</span>
            </label>
            <select
              id="shippingPayer"
              className={`${inputClasses} cursor-pointer appearance-none`}
              {...register("shippingPayer")}
            >
              <option value="seller">送料込み（出品者負担）</option>
              <option value="buyer">着払い（購入者負担）</option>
            </select>
            {errors.shippingPayer && (
              <p className={errorClasses}>{errors.shippingPayer.message}</p>
            )}
          </div>
        </div>
      </div>

      {/* サイドカラム：手取りプレビュー & 送信 */}
      <aside className="space-y-6">
        <div className="rounded-2xl border border-accent/20 bg-card-bg p-6">
          <p className="font-display text-xs uppercase tracking-widest text-accent">
            手取りプレビュー
          </p>
          <p className="mt-1 mb-4 text-sm text-text-secondary">
            入力した価格から自動計算します
          </p>

          <dl className="space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <dt className="text-text-secondary">販売価格</dt>
              <dd className="font-medium text-text-primary">
                {formatPrice(price)}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-text-secondary">
                販売手数料（{FEES.c2cSellRate}%）
              </dt>
              <dd className="text-danger">- {formatPrice(sellingFee)}</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-text-secondary">振込手数料</dt>
              <dd className="text-danger">- {formatPrice(payout)}</dd>
            </div>
            <div className="my-2 h-px bg-border" />
            <div className="flex items-center justify-between">
              <dt className="font-semibold text-text-primary">手取り</dt>
              <dd className="text-xl font-bold text-accent">
                {formatPrice(proceeds)}
              </dd>
            </div>
          </dl>
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={isSubmitting}
          className="w-full"
        >
          {isSubmitting ? "出品処理中..." : "出品する"}
        </Button>

        <p className="text-xs leading-relaxed text-text-secondary">
          出品は無料です。売れたときのみ販売手数料{FEES.c2cSellRate}
          %と振込手数料{formatPrice(FEES.payout)}
          がかかります。売上金のお受け取りには本人確認が必要です。
        </p>
      </aside>
    </form>
  );
}
