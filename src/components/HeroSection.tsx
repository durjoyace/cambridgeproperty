import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import hero from "@/content/hero.json";
import { portfolioItems } from "@/content/featured.json";
import { trackEvent } from "./Analytics";

const slides = portfolioItems;


export default function HeroSection({ children }: { children: React.ReactNode }) {
  const [index, setIndex] = useState(0);
  // On small screens the filmstrip is hidden. Load other slides on demand,
  // keeping previously viewed slides mounted for the crossfade.
  const [visited, setVisited] = useState<number[]>([0]);
  const current = slides[index];
  const show = (next: number) => {
    setVisited(prev => prev.includes(next) ? prev : [...prev, next]);
    setIndex(next);
  };
  const move = (by: number) => show((index + by + slides.length) % slides.length);

  return (
    <section className="opening" aria-label="Thane and Reeve">
      <div className="opening-art" aria-hidden>
        {slides.map((item, i) => (
          <img key={item.label} className={i === index ? "shown" : visited.includes(i) ? "" : "unseen"} alt="" src={item.image}
            loading={i === 0 ? "eager" : "lazy"} {...(i === 0 ? { fetchpriority: "high" } : {})} />
        ))}
      </div>
      <div className="frame opening-inner">
        <div className="opening-copy">
          <p className="kicker"><span />{hero.location}</p>
          <h1>{hero.headline} <em>{hero.emphasis}</em></h1>
          <p className="intro">{hero.intro}</p>
          <div className="actions">
            <a href="#portfolio" className="action light" onClick={() => trackEvent("cta_click", {event_label:"hero_work"})}>
              {hero.workButton} <ArrowDown size={17} />
            </a>
            <Link className="text-action" to="/sell-your-property" onClick={() => trackEvent("cta_click", {event_label:"hero_submit_property"})}>
              {hero.submitButton} <ArrowUpRight size={17}/>
            </Link>
          </div>
        </div>
        {current && <div className="gallery" role="group" aria-label="Featured properties">
          <div className="filmstrip">
            {slides.map((item, i) => (
              <button key={item.label} aria-label={"Show " + item.label}
                aria-pressed={index === i} onClick={() => show(i)}>
                <img alt="" src={item.image} loading="lazy"/>
              </button>
            ))}
          </div>
          <div className="caption" aria-live="polite" aria-atomic="true">
            <Link to={current.slug ? "/portfolio/"+current.slug : "/management"}>{current.label.split(" — ")[0]} <ArrowUpRight size={15}/></Link>
            <span>{current.location}{current.slug === "17-story-street" && " · Rendering"}</span>
          </div>
          {slides.length > 1 && <div className="gallery-buttons">
            <button aria-label="Previous property" onClick={() => move(-1)}><ArrowLeft size={18}/></button>
            <button aria-label="Next property" onClick={() => move(1)}><ArrowRight size={18}/></button>
          </div>}
        </div>}
      </div>
      {children}
    </section>
  );
}
