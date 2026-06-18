import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionWrapper } from "@/components/ui/MotionWrapper";
import { Pill } from "@/components/ui/Pill";
import { Button } from "@/components/ui/Button";
import { SellForm } from "@/components/sections/sell/SellForm";
import { sellSteps } from "@/lib/data/guide";
import { FEES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "出品する",
  description:
    "スマホひとつで、かんたん出品。LIT MARKETなら出品手数料無料、匿名配送対応、古物商運営だからあんしん。最短60秒で出品できます。",
};

const highlights = [
  { emoji: "🆓", label: "出品手数料無料" },
  { emoji: "💰", label: `売れたら販売手数料${FEES.c2cSellRate}%` },
  { emoji: "📦", label: "匿名配送に対応" },
  { emoji: "🛡️", label: "古物商運営であんしん" },
];

export default function SellPage() {
  return (
    <>
      {/* ヒーロー */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary to-sub-bg py-20 sm:py-24">
        <div className="pointer-events-none absolute -left-20 top-0 h-96 w-96 rounded-full bg-accent/10 blur-[120px] animate-pulse-slow" />
        <div className="pointer-events-none absolute right-0 bottom-0 h-80 w-80 rounded-full bg-accent/10 blur-[120px] animate-pulse-slow" />
        <Container className="relative">
          <MotionWrapper className="mx-auto max-w-3xl text-center">
            <Pill tone="accent" className="mb-5">
              個人のお客様 / C2C
            </Pill>
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-text-primary sm:text-5xl">
              スマホひとつで、
              <br className="sm:hidden" />
              <span className="text-accent">かんたん出品</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-text-secondary">
              写真を撮って、価格を決めるだけ。最短60秒で出品完了。古物商許可をもつLITが、はじめての出品もあんしんしてご利用いただける環境を整えています。
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {highlights.map((h) => (
                <span
                  key={h.label}
                  className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-2 text-sm font-medium text-text-primary"
                >
                  <span aria-hidden="true">{h.emoji}</span>
                  {h.label}
                </span>
              ))}
            </div>
            <div className="mt-10">
              <Button href="#sell-form" variant="primary" size="lg">
                さっそく出品する
              </Button>
            </div>
          </MotionWrapper>
        </Container>
      </section>

      {/* 出品の流れ */}
      <section className="py-16 sm:py-20">
        <Container>
          <MotionWrapper>
            <SectionHeading
              title="出品の流れ"
              subtitle="登録から売上金の受け取りまで、たった4ステップ"
            />
          </MotionWrapper>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {sellSteps.map((step, i) => (
              <MotionWrapper key={step.step} delay={i * 0.1}>
                <div className="h-full rounded-xl border border-border bg-card-bg p-6 transition-colors hover:border-accent/30">
                  <span className="font-display text-3xl font-bold text-accent/40">
                    {step.step}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold text-text-primary">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                    {step.body}
                  </p>
                </div>
              </MotionWrapper>
            ))}
          </div>
        </Container>
      </section>

      {/* 出品フォーム */}
      <section id="sell-form" className="scroll-mt-24 bg-sub-bg/40 py-16 sm:py-20">
        <Container>
          <MotionWrapper>
            <SectionHeading
              title="出品情報を入力"
              subtitle="必要な項目を入力して、出品を完了させましょう"
            />
          </MotionWrapper>
          <MotionWrapper delay={0.15}>
            <SellForm />
          </MotionWrapper>
        </Container>
      </section>

      {/* 本人確認の案内 */}
      <section className="py-16 sm:py-20">
        <Container>
          <MotionWrapper>
            <div className="mx-auto flex max-w-3xl flex-col items-start gap-4 rounded-2xl border border-border bg-card-bg p-8 sm:flex-row sm:items-center">
              <span className="text-4xl" aria-hidden="true">
                🪪
              </span>
              <div>
                <h3 className="text-lg font-semibold text-text-primary">
                  売上金のお受け取りには本人確認が必要です
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  LITは古物商許可事業者として、古物営業法に基づき本人確認（KYC）を実施しています。出品自体は本人確認前でも可能ですが、売上金の振込時には公的書類による確認が必要です。安心・安全な取引環境のため、ご協力をお願いいたします。
                </p>
              </div>
            </div>
          </MotionWrapper>
        </Container>
      </section>
    </>
  );
}
