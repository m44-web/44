"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  contactSchema,
  type ContactFormData,
  inquiryTypes,
} from "@/lib/validations";
import { Button } from "@/components/ui/Button";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: { customerType: "individual" },
  });

  const customerType = watch("customerType");

  const onSubmit = async (data: ContactFormData) => {
    setSubmitError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setSubmitted(true);
      } else {
        setSubmitError("送信に失敗しました。もう一度お試しください。");
      }
    } catch {
      setSubmitError("送信に失敗しました。もう一度お試しください。");
    }
  };

  if (submitted) {
    return (
      <div className="gradient-border rounded-2xl border border-accent/20 bg-card-bg py-16 text-center">
        <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full bg-accent/10 text-accent">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
        </div>
        <h2 className="mb-3 text-2xl font-bold text-text-primary">
          お問い合わせありがとうございます
        </h2>
        <p className="mx-auto max-w-md text-text-secondary">
          内容を確認のうえ、担当者より2営業日以内にご連絡いたします。
        </p>
      </div>
    );
  }

  const inputClasses =
    "w-full rounded-lg border border-border bg-sub-bg px-4 py-3 text-text-primary placeholder:text-text-secondary/50 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent transition-colors";
  const labelClasses = "block text-sm font-medium text-text-primary mb-2";
  const errorClasses = "text-danger text-sm mt-1";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="mx-auto max-w-2xl space-y-6 rounded-2xl border border-border bg-card-bg p-8 sm:p-10"
    >
      {/* お客様区分 */}
      <fieldset>
        <legend className={labelClasses}>
          お客様区分 <span className="text-danger">*</span>
        </legend>
        <div className="grid grid-cols-2 gap-3">
          {[
            { value: "individual", label: "個人のお客様" },
            { value: "business", label: "法人のお客様" },
          ].map((opt) => (
            <label
              key={opt.value}
              className={`flex cursor-pointer items-center justify-center gap-2 rounded-lg border px-4 py-3 text-sm transition-colors ${
                customerType === opt.value
                  ? "border-accent bg-accent/10 text-accent"
                  : "border-border bg-sub-bg text-text-secondary hover:border-accent/30"
              }`}
            >
              <input
                type="radio"
                value={opt.value}
                className="sr-only"
                {...register("customerType")}
              />
              {opt.label}
            </label>
          ))}
        </div>
        {errors.customerType && (
          <p className={errorClasses}>{errors.customerType.message}</p>
        )}
      </fieldset>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="companyName" className={labelClasses}>
            会社名{customerType === "business" && <span className="text-danger"> *</span>}
          </label>
          <input
            id="companyName"
            type="text"
            placeholder="例：株式会社サンプル"
            className={inputClasses}
            {...register("companyName")}
          />
        </div>
        <div>
          <label htmlFor="name" className={labelClasses}>
            お名前 <span className="text-danger">*</span>
          </label>
          <input
            id="name"
            type="text"
            placeholder="例：山田 太郎"
            className={inputClasses}
            {...register("name")}
          />
          {errors.name && <p className={errorClasses}>{errors.name.message}</p>}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className={labelClasses}>
            電話番号
          </label>
          <input
            id="phone"
            type="tel"
            placeholder="例：011-000-0000"
            className={inputClasses}
            {...register("phone")}
          />
        </div>
        <div>
          <label htmlFor="email" className={labelClasses}>
            メールアドレス <span className="text-danger">*</span>
          </label>
          <input
            id="email"
            type="email"
            placeholder="例：info@example.com"
            className={inputClasses}
            {...register("email")}
          />
          {errors.email && <p className={errorClasses}>{errors.email.message}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="inquiryType" className={labelClasses}>
          お問い合わせ種別 <span className="text-danger">*</span>
        </label>
        <select
          id="inquiryType"
          className={`${inputClasses} cursor-pointer appearance-none`}
          defaultValue=""
          {...register("inquiryType")}
        >
          <option value="" disabled>
            選択してください
          </option>
          {inquiryTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
        {errors.inquiryType && (
          <p className={errorClasses}>{errors.inquiryType.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="message" className={labelClasses}>
          お問い合わせ内容 <span className="text-danger">*</span>
        </label>
        <textarea
          id="message"
          rows={5}
          placeholder="ご相談内容をご記入ください"
          className={`${inputClasses} resize-y`}
          {...register("message")}
        />
        {errors.message && (
          <p className={errorClasses}>{errors.message.message}</p>
        )}
      </div>

      {submitError && (
        <p className="text-center text-sm text-danger">{submitError}</p>
      )}

      <div className="pt-4 text-center">
        <Button type="submit" size="lg" disabled={isSubmitting}>
          {isSubmitting ? "送信中..." : "送信する"}
        </Button>
      </div>
    </form>
  );
}
