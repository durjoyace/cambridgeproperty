import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { portfolioItems } from "@/content/featured.json";
import { pressItems } from "@/content/press.json";
import StreetStudy, { studySource } from "./StreetStudy";
import HeroSection from "./HeroSection";

function Project({ index }: { index: number }) {
  const item = portfolioItems[index];
  const [title, subtitle] = item.label.split(" — ");
  const path = item.slug ? "/portfolio/" + item.slug : "/management";
  // Keep the illustration paired with its source if an editor changes the order or image.
  const study = index !== 0 && item.slug === "17-story-street" && item.image === studySource;
  const layout = study ? "preservation" : index && !item.slug ? "evening" : "hotel";
  return (
    <article data-story={index} data-property={item.slug} id={index === 0 ? "portfolio" : undefined}
      className={"project " + layout} aria-labelledby={"project-" + index}>
      {study ? <StreetStudy src={item.image} /> : <img className="project-photo" alt="" src={item.image} loading={index ? "lazy" : "eager"} />}
      <div className="frame project-frame">
        <div className="project-line">
          <p className="kicker"><span />{String(index+1).padStart(2,"0")} &nbsp; / &nbsp; {item.tag}</p>
          {index === 0 && <Link className="text-action" to="/portfolio">Full portfolio <ArrowUpRight size={16}/></Link>}
        </div>
        <div className="project-body">
          <div>
            <h2 id={"project-" + index}><Link to={path}>{title}{subtitle && <em>{subtitle}</em>}</Link></h2>
            <p className="place">{item.location} · {item.units}</p>
          </div>
          <div>
            <p className="project-summary">{item.description}</p>
            <Link to={path} className="text-action">{item.slug ? "Explore project" : "Our management approach"} <ArrowUpRight size={17}/></Link>
          </div>
        </div>
        <dl className="project-stats">
          {item.figures.map(figure => <div key={figure.label}>
            <dt>{figure.label}</dt><dd>{figure.value}</dd>
          </div>)}
        </dl>
      </div>
    </article>
  );
}

export default function PortfolioSection() {
  const coverage = pressItems.filter(item => ["Development", "Finance"].includes(item.category)).sort((a,b) => b.date.localeCompare(a.date)).slice(0,3);
  return <>
    <HeroSection><Project index={0}/></HeroSection>
    {portfolioItems.slice(1).map((item,i) => <Project key={item.label} index={i+1}/>)}
    {coverage.length > 0 && <section aria-label="Selected press" className="frame chapter coverage">
      <div className="chapter-heading">
        <h2>In the <em>press</em></h2>
        <Link to="/press" className="text-action">All coverage <ArrowUpRight size={17}/></Link>
      </div>
      {coverage.map(item => <a href={item.url} key={item.url} target="_blank" rel="noopener noreferrer">
        <span>{item.source}</span><h3>{item.headline}</h3>
        <span>{item.date.slice(0,4)} <ArrowUpRight size={20}/></span>
      </a>)}
    </section>}
  </>;
}
