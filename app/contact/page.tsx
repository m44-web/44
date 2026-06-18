import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionWrapper } from "@/components/ui/MotionWrapper";
import { ContactForm } from "@/components/sections/contact/ContactForm";

export const metadata: Metadata = {
  title: "お問い合わせ",
  description:
    "LIT MARKETへのお問い合わせ。サービスのご質問、法人アカウント・出品、まとめ買取・卸のご相談など、お気軽にご連絡ください。",
};

export default function ContactPage() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <MotionWrapper>
          <SectionHeading
            title="お問い合わせ"
            subtitle="サービスのご質問から、法人の買取・出品・卸のご相談まで。お気軽にどうぞ。"
          />
        </MotionWrapper>

        <MotionWrapper delay={0.15}>
          <ContactForm />
        </MotionWrapper>
      </Container>
    </section>
  );
}
