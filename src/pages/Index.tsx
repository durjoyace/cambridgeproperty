import copy from "@/content/Index.json";
import HeroSection from "@/components/HeroSection";
import ThesisSection from "@/components/ThesisSection";
import FounderLetter from "@/components/FounderLetter";
import OperatorFramework from "@/components/OperatorFramework";
import PortfolioSection from "@/components/PortfolioSection";
import PrincipalsSection from "@/components/PrincipalsSection";
import CapitalAlignment from "@/components/CapitalAlignment";
import SubmitSection from "@/components/SubmitSection";
import FAQSection from "@/components/FAQSection";
import SEOHead from "@/components/seo/SEOHead";
import { PAGE_META } from "@/lib/seo/metadata";
import { localBusinessSchema, faqSchema } from "@/lib/seo/schemas";
import { PullQuote } from "@/components/brand/PullQuote";
import { ArchitecturalFigure } from "@/components/brand/ArchitecturalFigure";
import hotel907 from "@/assets/907-main.jpg?format=webp&as=url";

const homeFaqs = copy.homeFaqs;

const Index = () => {
  return (
    <>
      <SEOHead
        {...PAGE_META.home}
        schema={[localBusinessSchema(), faqSchema(homeFaqs)]}
      />
      <HeroSection />
      <FounderLetter />
      <ArchitecturalFigure
        src={hotel907}
        alt="907 Main — The Lark Cambridge, ground-up boutique hotel in Central Square"
        plate="Plate I."
        caption="907 Main &mdash; The Lark Cambridge"
        context="Central Square &middot; 67 keys &middot; $45M ground-up &middot; designed by Gensler Boston &middot; 2024"
      />
      <ThesisSection />
      <section className="bg-paper-warm py-12 md:py-16">
        <div className="container mx-auto px-6 md:px-12">
          <PullQuote attribution="Founding document, §01">
            The ampersand is{" "}
            <em className="not-italic font-serif">not a flourish.</em>
            <br />
            It is the promise that ownership and stewardship never get uncoupled.
          </PullQuote>
        </div>
      </section>
      <OperatorFramework />
      <PrincipalsSection />
      <PortfolioSection />
      <CapitalAlignment />
      <SubmitSection />
      <FAQSection faqs={homeFaqs} />
    </>
  );
};

export default Index;
