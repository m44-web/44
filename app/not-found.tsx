import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center py-20">
      <Container className="text-center">
        <p className="font-display text-6xl font-bold text-accent/40 sm:text-8xl">404</p>
        <h1 className="mt-4 text-2xl font-bold text-text-primary sm:text-3xl">
          ページが見つかりませんでした
        </h1>
        <p className="mx-auto mt-4 max-w-md text-text-secondary">
          お探しのページは移動または削除された可能性があります。
          トップページから商品をさがしてみてください。
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href="/">トップへ戻る</Button>
          <Button href="/items" variant="subtle">
            商品をさがす
          </Button>
        </div>
      </Container>
    </section>
  );
}
