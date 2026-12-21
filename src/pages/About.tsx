import copy from "@/content/About.json";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import SEOHead from "@/components/seo/SEOHead";
import { PAGE_META } from "@/lib/seo/metadata";
import { personSchema, breadcrumbSchema } from "@/lib/seo/schemas";
import FounderLetter from "@/components/FounderLetter";

const principals = copy.principals;

export default function About() {

  return (
    <>
      <SEOHead
        {...PAGE_META.about}
        schema={[
          ...principals.map((p) => personSchema({ ...p.schema, name: p.name, jobTitle: p.role })),
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "About", url: "/about" },
          ]),
        ]}
      />
      <Breadcrumbs />

      <section className="frame inner-intro">
        <h1 className="page-title">About Thane <em>&amp;</em> Reeve</h1>
        <p>A thane held land. A reeve looked after it. We chose both names because our team in Boston invests in real estate and runs the buildings we own.</p>
        <Link className="text-action" to="/contact">Contact the firm <ArrowRight size={16}/></Link>
      </section>
      <section className="frame chapter !pt-0" id="principals" aria-label="Our principals">
        <div className="people">
          {principals.map(person => <article id={person.anchor} key={person.anchor}>
            <p className="kicker">{person.role}</p>
            <h2 className="!text-4xl my-5">{person.name}</h2>
            <p className="font-serif italic mb-6">{person.credential}</p>
            <p className="description">{person.bio}</p>
            <p className="kicker mt-8 mb-4">Areas of focus</p>
            <ul>{person.focus.map(area => <li key={area} className="border-t border-ink/15 py-3">{area}</li>)}</ul>
            <Link className="text-action mt-6" to={"/about/" + person.anchor}>View {person.name}’s profile <ArrowRight size={16}/></Link>
          </article>)}
        </div>
      </section>
      <FounderLetter />
    </>
  );
}
