import copy from "@/content/SellYourProperty.json";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import SEOHead from "@/components/seo/SEOHead";
import PropertySubmissionForm from "@/components/forms/PropertySubmissionForm";
import PrivacyNotice from "@/components/forms/PrivacyNotice";
import FAQSection from "@/components/FAQSection";
import { PAGE_META } from "@/lib/seo/metadata";
import { faqSchema, breadcrumbSchema } from "@/lib/seo/schemas";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const acquisitionCriteria = copy.acquisitionCriteria;

const faqs = copy.faqs;

export default function SellYourProperty() {
  const sectionRef = useScrollReveal<HTMLElement>();

  return (
    <>
      <SEOHead
        {...PAGE_META.sellYourProperty}
        schema={[
          faqSchema(faqs),
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Submit a property", url: "/sell-your-property" },
          ]),
        ]}
      />
      <Breadcrumbs />

      <section className="frame inner-intro" ref={sectionRef}>
        <h1 className="page-title">Submit a property</h1>
        <p>Tell us about your property in the Northeast. Patrick Barrett or Timothy Johnson will review it and respond within 48 business hours.</p>
        <a className="action" href="#inquiry">Go to property form ↓</a>
      </section>
      <section className="bg-paper-warm py-10 md:py-16">
        <div className="frame grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-20">
          <div className="min-w-0">
            <details className="border-y border-ink/25">
              <summary className="font-serif text-2xl cursor-pointer py-5">What we look for</summary>
              <dl>{acquisitionCriteria.map(item => <div key={item.label} className="border-t border-ink/15 py-4">
                <dt className="kicker mb-2">{item.label}</dt><dd>{item.value}</dd>
              </div>)}</dl>
              <Link className="text-action my-5" to="/insights/greater-boston-multifamily-sale">Greater Boston seller checklist <ArrowRight size={16}/></Link>
            </details>
            <a className="text-action mt-4" href="mailto:acquisitions@thaneandreeve.com">acquisitions@thaneandreeve.com</a>
          </div>
          <div id="inquiry" tabIndex={-1} className="min-w-0">
            <PropertySubmissionForm variant="full" />
            <div className="mt-6"><PrivacyNotice /></div>
          </div>
        </div>
      </section>

      <FAQSection
        faqs={faqs}
        title="Questions for Thane & Reeve"
        label="Acquisition FAQ"
      />

      {/* Bottom CTA */}
      <section className="py-20 bg-ink">
        <div className="container mx-auto px-6 md:px-12 text-center max-w-2xl">
          <p className="font-serif italic text-lg text-paper/75 leading-[1.7] mb-8">
            Thane &amp; Reeve takes confidentiality seriously. Property submissions are
            read by the partners only — never listed, never forwarded.
          </p>
          <Link
            to="/about"
            className="inline-flex items-center gap-3 font-sans text-[13px] tracking-[0.07em] uppercase text-paper border-b border-paper/30 pb-1 hover:border-brass-light hover:text-brass-light transition-colors duration-300"
          >
            About the partners <ArrowRight size={13} />
          </Link>
        </div>
      </section>
    </>
  );
}
