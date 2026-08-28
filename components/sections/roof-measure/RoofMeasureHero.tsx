import { Container } from "@/components/ui/Container";
import { MotionWrapper } from "@/components/ui/MotionWrapper";

export function RoofMeasureHero() {
  return (
    <section className="py-24 pt-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-accent/5 to-transparent" />
      <Container className="relative">
        <MotionWrapper>
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-accent text-sm tracking-[0.2em] uppercase mb-4 font-display">
              Roof &amp; Wall Area Measurement
            </p>
            <h1 className="text-4xl font-bold text-text-primary sm:text-5xl">
              屋根・壁面積<span className="text-accent">かんたん計測</span>
            </h1>
            <p className="mt-6 text-lg text-text-secondary leading-relaxed">
              Googleマップの航空写真上で屋根の輪郭をなぞるだけで、
              面積を自動で算出します。壁の長さと高さから外壁面積の概算も可能です。
              住所を検索して、建物をクリックでなぞってみてください。
            </p>
          </div>
        </MotionWrapper>
      </Container>
    </section>
  );
}
