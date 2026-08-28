export const M2_PER_TSUBO = 3.30578512;

export function m2ToTsubo(m2: number): number {
  return m2 / M2_PER_TSUBO;
}

export type PitchOption = {
  /** 勾配（寸）: 水平10に対する立ち上がり */
  sun: number;
  label: string;
  /** 面積補正係数 = √(1 + (寸/10)²) */
  factor: number;
};

function pitch(sun: number, label: string): PitchOption {
  return { sun, label, factor: Math.sqrt(1 + (sun / 10) ** 2) };
}

export const PITCH_OPTIONS: PitchOption[] = [
  pitch(0, "陸屋根・フラット（0寸）"),
  pitch(1, "1寸勾配（約5.7°）"),
  pitch(2, "2寸勾配（約11.3°）"),
  pitch(3, "3寸勾配（約16.7°）"),
  pitch(4, "4寸勾配（約21.8°）"),
  pitch(5, "5寸勾配（約26.6°）"),
  pitch(6, "6寸勾配（約31.0°）"),
  pitch(7, "7寸勾配（約35.0°）"),
  pitch(8, "8寸勾配（約38.7°）"),
  pitch(10, "矩勾配（45°）"),
];

export function formatArea(m2: number): string {
  return m2.toLocaleString("ja-JP", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
}
