import FAQSection from "@/components/FAQSection";
import copy from "@/content/Capital.json";
import SEOHead from "@/components/seo/SEOHead";
import { PAGE_META } from "@/lib/seo/metadata";
import { faqSchema, breadcrumbSchema, serviceSchema } from "@/lib/seo/schemas";
import DivisionPage, { DivisionPageContent } from "@/components/layout/DivisionPage";
import hotel907 from "@/assets/907-main.jpg?format=webp&as=url";

const content: DivisionPageContent = { ...copy.content, division: "Capital", tone: "ink", sisters: copy.content.sisters as DivisionPageContent["sisters"], figure: {
    src: hotel907,
    alt: "907 Main hotel in Central Square, Cambridge",
    caption: "907 Main — Central Square",
    context:
      "67 rooms · $45M project budget · $37.75M construction loan",
    plate: "Plate III.",
  } };

export default function Capital() {
  return (
    <>
      <SEOHead
        {...PAGE_META.capital}
        schema={[
          faqSchema(copy.faqs),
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
      <FAQSection faqs={copy.faqs} label="Capital" title="Questions from investment partners" />
    </>
  );
}
