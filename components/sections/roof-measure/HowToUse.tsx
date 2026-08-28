import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionWrapper } from "@/components/ui/MotionWrapper";
import { Button } from "@/components/ui/Button";

const steps = [
  {
    step: "01",
    title: "住所を検索",
    description:
      "計測したい建物の住所を入力すると、航空写真がその場所へ移動します。地図のドラッグやズームでも探せます。",
  },
  {
    step: "02",
    title: "屋根や壁をなぞる",
    description:
      "屋根の角を順番にクリックして輪郭を描き、「この面を確定」を押します。壁モードに切り替えれば、壁のラインをなぞって長さを計測できます。",
  },
  {
    step: "03",
    title: "面積を確認",
    description:
      "面積は自動で合計されます。屋根は勾配補正、壁は高さの入力で、実面積の目安と坪数が表示されます。",
  },
];

export function HowToUse() {
  return (
    <section className="py-24 bg-sub-bg">
      <Container>
        <SectionHeading
          title="使い方"
          subtitle="3ステップで屋根・壁面積の目安がわかります"
        />
        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((item, index) => (
            <MotionWrapper key={item.step} delay={index * 0.1}>
              <Card className="h-full">
                <p className="text-accent font-display text-3xl font-bold mb-4">
                  {item.step}
                </p>
                <h3 className="text-lg font-bold text-text-primary mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {item.description}
                </p>
              </Card>
            </MotionWrapper>
          ))}
        </div>
        <MotionWrapper delay={0.3}>
          <div className="mt-16 text-center">
            <p className="text-text-secondary mb-6">
              計測結果をもとにしたサイネージ設置のご相談も承っています。
            </p>
            <Button href="/contact" size="lg">
              お問い合わせはこちら
            </Button>
          </div>
        </MotionWrapper>
      </Container>
    </section>
  );
}
