import copy from "@/content/Management.json";
import SEOHead from "@/components/seo/SEOHead";
import FAQSection from "@/components/FAQSection";
import { PAGE_META } from "@/lib/seo/metadata";
import { serviceSchema, breadcrumbSchema, faqSchema } from "@/lib/seo/schemas";
import DivisionPage, { DivisionPageContent } from "@/components/layout/DivisionPage";
import { PullQuote } from "@/components/brand/PullQuote";

const content: DivisionPageContent = { ...copy.content, division: "Management", tone: "ink", sisters: copy.content.sisters as DivisionPageContent["sisters"] };

const managementFaqs = copy.managementFaqs;

export default function Management() {
  return (
    <>
      <SEOHead
        {...PAGE_META.management}
        schema={[
          serviceSchema(
            "Thane & Reeve Management",
            "Institutional-grade asset and property management for the firm's Northeast portfolio. AppFolio-powered operations, transparent reporting, principal accountability.",
            "/management",
          ),
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Management", url: "/management" },
          ]),
          faqSchema(managementFaqs),
        ]}
      />
      <DivisionPage content={content} />
      <section className="bg-paper-warm py-16 md:py-20">
        <div className="container mx-auto px-6 md:px-12">
          <PullQuote attribution="House view, T&R Management">
            The team that holds the asset at year seven is{" "}
            <em className="not-italic font-serif">the team that bought it at year one.</em>
          </PullQuote>
        </div>
      </section>
      <FAQSection faqs={managementFaqs} label="Operations" title="Questions from owners & partners" />
    </>
  );
}
