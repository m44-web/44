import { HeroSection } from "@/components/sections/home/HeroSection";
import { CategorySection } from "@/components/sections/home/CategorySection";
import { FeaturedItems } from "@/components/sections/home/FeaturedItems";
import { DualModelSection } from "@/components/sections/home/DualModelSection";
import { TrustSection } from "@/components/sections/home/TrustSection";
import { ValueProps } from "@/components/sections/home/ValueProps";
import { HowItWorks } from "@/components/sections/home/HowItWorks";
import { CTASection } from "@/components/sections/home/CTASection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <CategorySection />
      <FeaturedItems />
      <DualModelSection />
      <TrustSection />
      <ValueProps />
      <HowItWorks />
      <CTASection />
    </>
  );
}
