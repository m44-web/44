import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionWrapper } from "@/components/ui/MotionWrapper";
import { Pill } from "@/components/ui/Pill";
import { Button } from "@/components/ui/Button";
import { Accordion } from "@/components/ui/Accordion";
import { BusinessServices } from "@/components/sections/business/BusinessServices";
import { BusinessFlow } from "@/components/sections/business/BusinessFlow";
import { businessStats, businessFaqs } from "@/lib/data/business";
import { COMPANY_NAME, ANTIQUE_LICENSE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "法人のお客様",
  description:
    "在庫処分・まとめ買取・法人出品・卸取引まで。古物商許可をもつLIT MARKETが、法人のリユースビジネスをまとめて支援します。請求書払い・在庫連携API対応。",
};

export default function BusinessPage() {
  return (
    <>
      {/* ヒーロー（ゴールド） */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary to-sub-bg py-20 sm:py-24">
        <div className="pointer-events-none absolute -right-20 top-0 h-96 w-96 rounded-full bg-accent-2/10 blur-[120px] animate-pulse-slow" />
        <div className="pointer-events-none absolute left-0 bottom-0 h-80 w-80 rounded-full bg-accent-2/10 blur-[120px] animate-pulse-slow" />
        <Container className="relative">
          <MotionWrapper className="mx-auto max-w-3xl text-center">
            <Pill tone="gold" className="mb-5">
              法人のお客様 / B2B
            </Pill>
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-text-primary sm:text-5xl">
              在庫・買取・卸を、
              <br className="sm:hidden" />
              <span className="text-accent-2">まとめて回す</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-text-secondary">
              余剰在庫の処分から販路拡大、事業者間の卸取引まで。古物商許可をもつ
              {COMPANY_NAME}
              が、リユースのバリューチェーンをワンストップでご支援します。
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button href="/contact" variant="gold" size="lg">
                資料請求・お問い合わせ
              </Button>
              <Button href="/items?seller=business" variant="outline" size="lg">
                法人出品の商品を見る
              </Button>
            </div>
          </MotionWrapper>

          {/* 数値ステータス */}
          <MotionWrapper delay={0.2} className="mx-auto mt-14 max-w-4xl">
            <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {businessStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-accent-2/20 bg-card-bg p-5 text-center"
                >
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span className="block text-2xl font-bold text-accent-2 sm:text-3xl">
                      {stat.value}
                    </span>
                    <span className="mt-1 block text-xs text-text-secondary sm:text-sm">
                      {stat.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </MotionWrapper>
        </Container>
      </section>

      {/* サービス */}
      <BusinessServices />

      {/* 古物商トラストブロック */}
      <section className="py-16 sm:py-20">
        <Container>
          <MotionWrapper>
            <div className="relative overflow-hidden rounded-2xl border border-accent-2/20 bg-card-bg p-8 sm:p-12 glow-gold">
              <div className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 rounded-full bg-accent-2/10 blur-[100px]" />
              <div className="relative grid items-center gap-8 lg:grid-cols-[auto_1fr]">
                <span className="text-6xl" aria-hidden="true">
                  🏛️
                </span>
                <div>
                  <Pill tone="gold" className="mb-4">
                    古物商許可事業者
                  </Pill>
                  <h2 className="text-2xl font-bold text-text-primary sm:text-3xl">
                    法令を遵守した、適正な仕入れ・卸・買取
                  </h2>
                  <p className="mt-4 leading-relaxed text-text-secondary">
                    {COMPANY_NAME}
                    は古物商許可をもつ事業者として、古物営業法に基づき取引記録の保管・本人確認を徹底しています。事業者間でも、安心して適正な仕入れ・卸・買取を行える取引基盤を提供します。
                  </p>
                  <p className="mt-4 inline-block rounded-lg border border-border bg-sub-bg px-4 py-2 text-sm font-medium text-text-primary">
                    {ANTIQUE_LICENSE}
                  </p>
                </div>
              </div>
            </div>
          </MotionWrapper>
        </Container>
      </section>

      {/* 導入の流れ */}
      <BusinessFlow />

      {/* FAQ */}
      <section className="py-16 sm:py-20">
        <Container className="max-w-3xl">
          <MotionWrapper>
            <SectionHeading
              title="よくあるご質問"
              subtitle="法人アカウント・取引に関するご質問"
            />
          </MotionWrapper>
          <MotionWrapper delay={0.15}>
            <Accordion items={[...businessFaqs]} />
          </MotionWrapper>
        </Container>
      </section>

      {/* 最終CTA */}
      <section className="bg-sub-bg/40 py-16 sm:py-20">
        <Container>
          <MotionWrapper>
            <div className="relative mx-auto max-w-4xl overflow-hidden rounded-2xl border border-accent-2/20 bg-gradient-to-br from-card-bg to-sub-bg p-10 text-center sm:p-14">
              <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-accent-2/10 blur-[100px] animate-pulse-slow" />
              <div className="relative">
                <h2 className="text-2xl font-bold text-text-primary sm:text-3xl">
                  まずはお気軽にご相談ください
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-text-secondary">
                  事業内容や利用目的をお聞かせいただければ、最適なプランをご提案します。資料請求のみでも歓迎です。
                </p>
                <div className="mt-8">
                  <Button href="/contact" variant="gold" size="lg">
                    法人のお問い合わせ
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
