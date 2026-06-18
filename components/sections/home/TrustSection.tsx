import { Container } from "@/components/ui/Container";
import { MotionWrapper } from "@/components/ui/MotionWrapper";
import { Button } from "@/components/ui/Button";
import { trustPoints } from "@/lib/data/home";
import { ANTIQUE_LICENSE } from "@/lib/constants";

export function TrustSection() {
  return (
    <section className="relative overflow-hidden bg-sub-bg py-20">
      <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]" />
      <Container className="relative">
        <MotionWrapper>
          <div className="mx-auto max-w-3xl text-center">
            <span className="font-display text-xs uppercase tracking-[0.3em] text-accent">
              Trust &amp; Safety
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
              古物商だから、できる安心。
            </h2>
            <p className="mt-4 leading-relaxed text-text-secondary">
              LITは古物営業法に基づく許可を取得した事業者が運営しています。
              本人確認・取引記録・真贋鑑定を通じて、不正な品の流通を防ぎ、
              個人にも法人にも安心して使えるマーケットを実現します。
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-lg border border-accent/30 bg-card-bg px-4 py-2 text-sm text-text-secondary">
              <span className="text-accent">🛡️</span>
              {ANTIQUE_LICENSE}
            </div>
          </div>
        </MotionWrapper>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {trustPoints.map((t, i) => (
            <MotionWrapper key={t.title} delay={i * 0.08}>
              <div className="h-full rounded-xl border border-border bg-card-bg p-6 transition-colors hover:border-accent/30">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10 text-2xl">
                  {t.emoji}
                </div>
                <h3 className="mt-4 font-semibold text-text-primary">{t.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">{t.body}</p>
              </div>
            </MotionWrapper>
          ))}
        </div>

        <MotionWrapper delay={0.1}>
          <div className="mt-10 text-center">
            <Button href="/guide#safety" variant="outline">
              安全への取り組みを見る
            </Button>
          </div>
        </MotionWrapper>
      </Container>
    </section>
  );
}
