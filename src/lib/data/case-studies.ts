import copy from "@/content/properties.json";

export interface PerformanceMetric {
  label: string;
  value: string;
  context?: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  location: string;
  units?: number;
  assetType: string;
  strategy: string;
  status: "Active" | "Stabilized" | "In Development" | "Planning";
  statusDetail?: string;
  description: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  performanceSnapshot?: PerformanceMetric[];
  image?: string;
  imageAlt?: string;
  sources?: { label: string; url: string }[];
  // Extended fields for property detail pages
  fullDescription?: string;
  timeline?: { date: string; event: string }[];
  detailMetrics?: { label: string; value: string }[];
  neighborhood?: string;
  videoUrl?: string; // YouTube or Vimeo embed URL
}

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((cs) => cs.slug === slug);
}

export const caseStudies: CaseStudy[] = copy.caseStudies as CaseStudy[];
