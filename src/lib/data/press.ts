import copy from "@/content/press.json";
export interface PressItem {
  headline: string;
  source: string;
  date: string;
  url: string;
  excerpt: string;
  category: "Development" | "Community" | "Policy" | "Finance" | "Zoning";
}

export interface MilestoneItem {
  year: string;
  title: string;
  description: string;
  approval?: string;
  sources?: { label: string; url: string }[];
}

export const pressItems: PressItem[] = copy.pressItems as PressItem[];

export const publicRecord: MilestoneItem[] = copy.publicRecord;

export const categoryColors: Record<PressItem["category"], string> = {
  Development: "border-gold/40 text-gold",
  Community: "border-emerald-500/40 text-emerald-400",
  Policy: "border-blue-400/40 text-blue-400",
  Finance: "border-amber-400/40 text-amber-300",
  Zoning: "border-violet-400/40 text-violet-400",
};
