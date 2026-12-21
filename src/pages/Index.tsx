import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { homeFaqs } from "@/content/Index.json";
import { divisions } from "@/content/hero.json";
import PortfolioSection from "@/components/PortfolioSection";
import PrincipalsSection from "@/components/PrincipalsSection";
import FAQSection from "@/components/FAQSection";
import SEOHead from "@/components/seo/SEOHead";
import { PAGE_META } from "@/lib/seo/metadata";
import { faqSchema } from "@/lib/seo/schemas";

export default function Index() {
  return (
    <>
      <SEOHead {...PAGE_META.home} schema={[faqSchema(homeFaqs)]} />
      <PortfolioSection />
      <section className="disciplines chapter" aria-label="Our disciplines">
        <div className="frame">
          <p className="kicker">What we do</p>
          {Object.entries(divisions).map(([name,summary],i) => (
            <Link key={name} to={"/"+name.toLowerCase()}>
              <span aria-hidden>{["I.","II.","III."][i]}</span>
              <h2>{name}</h2><p>{summary}</p><ArrowUpRight aria-hidden/>
            </Link>
          ))}
        </div>
      </section>
      <PrincipalsSection />
      <section className="invitation">
        <div className="frame">
          <h2>Considering <em>a sale?</em></h2>
          <div>
            <p>Bring your property directly to Patrick and Timothy. A principal reviews every submission.</p>
            <Link className="action light" to="/sell-your-property">Submit a property <ArrowRight size={17}/></Link>
          </div>
        </div>
      </section>
      <FAQSection faqs={homeFaqs} title="Common questions" label="Working with us" />
    </>
  );
}
