import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionWrapper } from "@/components/ui/MotionWrapper";
import { Pill } from "@/components/ui/Pill";
import { Button } from "@/components/ui/Button";
import { Accordion } from "@/components/ui/Accordion";
import { StepFlow } from "@/components/sections/guide/StepFlow";
import { FeeTable } from "@/components/sections/guide/FeeTable";
import {
  buySteps,
  sellSteps,
  safetyMeasures,
  guideFaqs,
} from "@/lib/data/guide";
import { ANTIQUE_LICENSE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "ご利用ガイド",
  description:
    "LIT MARKETの使い方ガイド。買う・売るの流れ、あんしん・安全への取り組み、手数料について。古物商運営だからできる安全な取引をわかりやすくご案内します。",
};

export default function GuidePage() {
  return (
    <>
      {/* ヒーロー */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary to-sub-bg py-20 sm:py-24">
        <div className="pointer-events-none absolute -left-20 top-0 h-96 w-96 rounded-full bg-accent/10 blur-[120px] animate-pulse-slow" />
        <div className="pointer-events-none absolute right-0 bottom-0 h-72 w-72 rounded-full bg-accent/10 blur-[120px] animate-pulse-slow" />
        <Container className="relative">
          <MotionWrapper className="mx-auto max-w-3xl text-center">
            <Pill tone="accent" className="mb-5">
              ご利用ガイド
            </Pill>
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-text-primary sm:text-5xl">
              はじめての方も、
              <br className="sm:hidden" />
              <span className="text-accent">あんしんして使える</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-text-secondary">
              買い方・売り方から、安全への取り組み、手数料まで。LIT
              MARKETの使い方をまとめてご案内します。
            </p>
          </MotionWrapper>
        </Container>
      </section>

      {/* 買うときの流れ */}
      <section className="py-16 sm:py-20">
        <Container>
          <MotionWrapper>
            <SectionHeading
              title="買うときの流れ"
              subtitle="ほしい商品を見つけて、あんしんのエスクロー決済で購入"
            />
          </MotionWrapper>
          <StepFlow steps={buySteps} />
        </Container>
      </section>

      {/* 売るときの流れ */}
      <section className="bg-sub-bg/40 py-16 sm:py-20">
        <Container>
          <MotionWrapper>
            <SectionHeading
              title="売るときの流れ"
              subtitle="スマホひとつで出品。匿名配送で安全に発送できます"
            />
          </MotionWrapper>
          <StepFlow steps={sellSteps} />
          <MotionWrapper delay={0.2} className="mt-10 text-center">
            <Button href="/sell" variant="primary" size="lg">
              出品をはじめる
            </Button>
          </MotionWrapper>
        </Container>
      </section>

      {/* あんしん・安全への取り組み */}
      <section id="safety" className="scroll-mt-24 py-16 sm:py-20">
        <Container>
          <MotionWrapper>
            <SectionHeading
              title="あんしん・安全への取り組み"
              subtitle="古物商許可をもつ運営だからできる、安全な取引環境"
            />
          </MotionWrapper>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {safetyMeasures.map((measure, i) => (
              <MotionWrapper key={measure.title} delay={i * 0.1}>
                <div className="h-full rounded-xl border border-border bg-card-bg p-6 transition-colors hover:border-accent/30">
                  <span className="text-4xl" aria-hidden="true">
                    {measure.emoji}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-text-primary">
                    {measure.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                    {measure.body}
                  </p>
                </div>
              </MotionWrapper>
            ))}
          </div>
          <MotionWrapper delay={0.2}>
            <p className="mx-auto mt-8 max-w-2xl rounded-lg border border-border bg-sub-bg px-4 py-3 text-center text-sm text-text-secondary">
              LITは古物商許可事業者です（{ANTIQUE_LICENSE}）。
            </p>
          </MotionWrapper>
        </Container>
      </section>

      {/* 手数料について */}
      <section id="fees" className="scroll-mt-24 bg-sub-bg/40 py-16 sm:py-20">
        <Container className="max-w-4xl">
          <MotionWrapper>
            <SectionHeading
              title="手数料について"
              subtitle="登録・出品は無料。売れたときだけ手数料がかかります"
            />
          </MotionWrapper>
          <MotionWrapper delay={0.15}>
            <FeeTable />
          </MotionWrapper>
          <MotionWrapper delay={0.2}>
            <p className="mt-4 text-center text-xs text-text-secondary">
              ※ 表示は税込／参考値です。法人プランの詳細はお問い合わせください。
            </p>
          </MotionWrapper>
        </Container>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-20">
        <Container className="max-w-3xl">
          <MotionWrapper>
            <SectionHeading
              title="よくあるご質問"
              subtitle="ご利用にあたってよくいただくご質問"
            />
          </MotionWrapper>
          <MotionWrapper delay={0.15}>
            <Accordion items={[...guideFaqs]} />
          </MotionWrapper>
        </Container>
      </section>

      {/* CTA */}
      <section className="bg-sub-bg/40 py-16 sm:py-20">
        <Container>
          <MotionWrapper>
            <div className="relative mx-auto max-w-4xl overflow-hidden rounded-2xl border border-accent/20 bg-gradient-to-br from-card-bg to-sub-bg p-10 text-center sm:p-14">
              <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-accent/10 blur-[100px] animate-pulse-slow" />
              <div className="relative">
                <h2 className="text-2xl font-bold text-text-primary sm:text-3xl">
                  さっそく、はじめてみましょう
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-text-secondary">
                  売るのも買うのも、LIT MARKETならかんたん・あんしん。
                </p>
                <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                  <Button href="/sell" variant="primary" size="lg">
                    出品する
                  </Button>
                  <Button href="/items" variant="outline" size="lg">
                    商品をさがす
                  </Button>
                </div>
              </div>
            </div>
          </MotionWrapper>
        </Container>
      </section>
    </>
  );
}
