import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { principals } from "@/content/About.json";
import { letter } from "@/content/hero.json";

export default function PrincipalsSection() {
  return <section className="frame chapter" aria-labelledby="principals">
    <div className="chapter-heading">
      <h2 id="principals">Our <em>principals</em></h2>
      <Link className="text-action" to="/about">About the firm <ArrowUpRight size={17}/></Link>
    </div>
    <div className="people">
      {principals.map(person => <article key={person.name}>
        <p className="kicker">{person.homeRole}</p>
        <h3><Link to={"/about/" + person.anchor} className="hover:underline">{person.name}</Link></h3>
        <p className="description">{person.homeSummary}</p>
      </article>)}
    </div>
    <div className="letter-note">
      <p className="kicker">{principals[0].name} · Founder</p>
      <div><blockquote>“{letter.excerpt} <em>{letter.emphasis}</em>”</blockquote>
      <Link to="/about#letter" className="text-action">Read Patrick’s letter <ArrowUpRight size={17}/></Link></div>
    </div>
  </section>;
}
