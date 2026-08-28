import type { Metadata } from "next";
import { RoofMeasureHero } from "@/components/sections/roof-measure/RoofMeasureHero";
import { RoofMeasureTool } from "@/components/sections/roof-measure/RoofMeasureTool";
import { HowToUse } from "@/components/sections/roof-measure/HowToUse";

export const metadata: Metadata = {
  title: "屋根・壁面積計測",
  description:
    "Googleマップの航空写真上で屋根の輪郭をなぞるだけで、屋根面積を自動計測。壁の長さと高さから外壁面積の概算、勾配補正や坪換算にも対応した無料ツールです。",
};

export default function RoofMeasurePage() {
  return (
    <>
      <RoofMeasureHero />
      <RoofMeasureTool />
      <HowToUse />
    </>
  );
}
