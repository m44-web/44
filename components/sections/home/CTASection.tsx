import { Container } from "@/components/ui/Container";
import { MotionWrapper } from "@/components/ui/MotionWrapper";
import { Button } from "@/components/ui/Button";

export function CTASection() {
  return (
    <section className="py-24">
      <Container>
        <MotionWrapper>
          <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-card-bg to-sub-bg px-6 py-16 text-center sm:px-12">
            <div className="absolute -left-10 -top-10 h-56 w-56 rounded-full bg-accent/15 blur-[100px]" />
            <div className="absolute -bottom-10 -right-10 h-56 w-56 rounded-full bg-accent-2/15 blur-[100px]" />
            <div className="relative">
              <h2 className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
                さあ、はじめよう。
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-text-secondary">
                眠っているモノを次の誰かへ。個人の出品も、法人の取引も、
                LIT MARKETならかんたんに、安心して。
              </p>
              <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                <Button href="/sell" size="lg">
                  出品する
                </Button>
                <Button href="/items" variant="subtle" size="lg">
                  商品をさがす
                </Button>
                <Button href="/business" variant="gold" size="lg">
                  法人のお客様はこちら
                </Button>
              </div>
            </div>
          </div>
        </MotionWrapper>
      </Container>
    </section>
  );
}
