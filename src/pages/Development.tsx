import copy from "@/content/Development.json";
import SEOHead from "@/components/seo/SEOHead";
import { PAGE_META } from "@/lib/seo/metadata";
import { breadcrumbSchema, serviceSchema } from "@/lib/seo/schemas";
import DivisionPage, { DivisionPageContent } from "@/components/layout/DivisionPage";

const content: DivisionPageContent = { ...copy.content, division: "Development", tone: "paper", sisters: copy.content.sisters as DivisionPageContent["sisters"] };

export default function Development() {
  return (
    <>
      <SEOHead
        {...PAGE_META.development}
        schema={[
          serviceSchema(
            "Thane & Reeve Development",
            "Ground-up real estate development across the Northeast — entitlement-led, purpose-built, built to hold.",
            "/development",
          ),
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Development", url: "/development" },
          ]),
        ]}
      />
      <DivisionPage content={content} />
    </>
  );
}
