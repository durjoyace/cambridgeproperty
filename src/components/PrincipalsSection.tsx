import { principals } from "@/content/About.json";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

/**
 * Editorial principal spread for the home page. Both partners shown at
 * parity. Patrick carries a real photograph; Tim is rendered as a
 * deliberate partner plate built from the same cadastral geometry as the
 * hero. It is an intentional identity graphic—not a simulated portrait—
 * and keeps both partners at visual parity.
 */
export default function PrincipalsSection() {
  const sectionRef = useScrollReveal<HTMLElement>();

  return (
    <section
      ref={sectionRef}
      className="relative bg-paper-warm py-20 md:py-28 overflow-hidden"
      aria-label="The principals"
    >
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <div className="mb-12 md:mb-16" data-reveal>
            <div>
              <p className="font-sans text-[11px] tracking-[0.26em] uppercase text-brass mb-5">
                The Principals
              </p>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl leading-[1.12] text-ink tracking-tight max-w-none">
                Two senior decisions per investment.{" "}
                <span className="italic">Personal capital in every transaction.</span>
              </h2>
            </div>
            <p className="mt-6 ml-auto font-serif italic text-ink/60 text-sm md:text-base max-w-xs text-right">
              Boston &middot; NYC corridor
              <br />
              Established MMXXVI
            </p>
          </div>

          <div className="h-px w-full bg-ink/20 mb-14 md:mb-20" data-reveal-rule />

          {/* Two-up principal grid */}
          <div className="grid md:grid-cols-2 gap-10 md:gap-14">
            {principals.map((person, index) => (
            <article key={person.name} data-reveal>
              <figure className="relative aspect-[4/5] overflow-hidden bg-ink/10 mb-6">
                <img
                  src={person.image}
                  alt={person.name}
                  className={person.image.endsWith(".svg") ? "w-full h-full object-cover" : "w-full h-full object-cover object-top grayscale contrast-[1.05] brightness-[0.97]"}
                  loading="lazy"
                  width={800}
                  height={1000}
                />
              </figure>
              <figcaption className="mb-6 flex items-baseline justify-between font-sans text-[11px] tracking-[0.22em] uppercase text-ink/65">
                <span>Cambridge &middot; MMXXVI</span>
                <span className="font-serif italic tracking-normal normal-case text-sm text-ink/65">
                  Plate №&thinsp;{String(index + 1).padStart(2, "0")}
                </span>
              </figcaption>
              <p className="font-sans text-[11px] tracking-[0.22em] uppercase text-brass mb-4">{person.homeRole}</p>
              <h3 className="font-serif text-3xl md:text-4xl text-ink tracking-tight leading-[1.05] mb-4">
                {person.name}
              </h3>
              <p className="font-serif italic text-ink/65 text-sm md:text-base mb-6 leading-snug">{person.homeCredential}</p>
              <div className="h-px w-12 bg-brass mb-6" />
              <p className="font-serif text-base md:text-lg leading-[1.7] text-ink/85 mb-6">{person.homeSummary}</p>
              <p className="font-serif italic text-base md:text-lg leading-[1.55] text-ink/85 border-l-[1.5px] border-brass pl-5">{person.quote}</p>
            </article>
            ))}
          </div>

          {/* Footer rule */}
          <div className="mt-16 md:mt-20 pt-10 border-t border-ink/15 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <p className="font-serif italic text-ink/65 text-sm md:text-base max-w-xl">
              The firm is deliberately small. Two senior decisions per
              investment. Personal capital in every transaction.
            </p>
            <Link
              to="/about"
              className="inline-flex items-center gap-3 font-sans text-[11px] tracking-[0.24em] uppercase text-ink border-b border-ink/30 pb-1 hover:border-brass hover:text-brass transition-colors duration-300 self-start sm:self-auto"
            >
              Read the firm
              <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
