import copy from "@/content/Capital.json";
import SEOHead from "@/components/seo/SEOHead";
import { PAGE_META } from "@/lib/seo/metadata";
import { breadcrumbSchema, serviceSchema } from "@/lib/seo/schemas";
import DivisionPage, { DivisionPageContent } from "@/components/layout/DivisionPage";
import hotel907 from "@/assets/907-main.jpg?format=webp&as=url";

const content: DivisionPageContent = { ...copy.content, division: "Capital", tone: "ink", sisters: copy.content.sisters as DivisionPageContent["sisters"], figure: {
    src: hotel907,
    alt: "907 Main — The Lark Cambridge, Thane & Reeve Capital flagship transaction",
    caption: "907 Main — The Lark Cambridge",
    context:
      "Central Square · 67 keys · $45M ground-up · $37.75M institutional debt · 2024",
    plate: "Plate III.",
  } };

export default function Capital() {
  return (
    <>
      <SEOHead
        {...PAGE_META.capital}
        schema={[
          serviceSchema(
            "Thane & Reeve Capital",
            "Acquisitions, syndications, and structured equity for institutional-quality real estate in the Northeast.",
            "/capital",
          ),
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Capital", url: "/capital" },
          ]),
        ]}
      />
      <DivisionPage content={content} />
    </>
  );
}
