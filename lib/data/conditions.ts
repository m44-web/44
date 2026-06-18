export type ItemCondition = "new" | "like-new" | "good" | "fair" | "used";

export interface ConditionMeta {
  value: ItemCondition;
  label: string;
  short: string;
}

export const conditions: ConditionMeta[] = [
  { value: "new", label: "新品・未使用", short: "新品" },
  { value: "like-new", label: "未使用に近い", short: "ほぼ新品" },
  { value: "good", label: "目立った傷や汚れなし", short: "美品" },
  { value: "fair", label: "やや傷や汚れあり", short: "良好" },
  { value: "used", label: "全体的に状態が悪い", short: "使用感あり" },
];

export function getCondition(value: ItemCondition): ConditionMeta {
  return conditions.find((c) => c.value === value) ?? conditions[2];
}
