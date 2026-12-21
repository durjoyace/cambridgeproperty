import { letter } from "@/content/hero.json";
import { useScrollReveal } from "@/hooks/useScrollReveal";

/**
 * A long-copy founder's letter. Single justified column, body Fraunces,
 * brass signature plate. The Ogilvy long-copy ad as a website section —
 * an LP can read it start to finish and walk away with a position.
 *
 * Voice is Patrick's. The argument is the firm's premise: that
 * specialization is the wrong frame for what produces real estate returns,
 * and that ownership and operations have to be held under one accountable
 * roof to compound.
 */
export default function FounderLetter() {
  const sectionRef = useScrollReveal<HTMLElement>();

  return (
    <section
      ref={sectionRef}
      className="relative bg-paper py-20 md:py-28 overflow-hidden"
      aria-label="A note from the founder"
    >
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-3xl mx-auto">
          {/* Header — chapter-style */}
          <div className="mb-10 md:mb-12 flex items-baseline justify-between" data-reveal>
            <p className="font-sans text-[11px] tracking-[0.26em] uppercase text-brass">
              A note from the founder
            </p>
            <p className="font-serif italic text-ink/65 text-sm">
              Boston &middot; MMXXVI
            </p>
          </div>
          <div className="h-px w-full bg-ink/20 mb-10 md:mb-12" data-reveal-rule />

          {/* Long-form body — single justified column */}
          <article
            className="font-serif text-lg md:text-xl leading-[1.75] text-ink/85 [&>p]:mb-7 [&>p:last-of-type]:mb-0"
            style={{ textAlign: "justify", hyphens: "auto" }}
            data-reveal
          >
            <p className="first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-[2.6em] first-letter:leading-[0.85] first-letter:text-ink">
              {letter.opening}
            </p>
            <p>
              {letter.observation}{" "}
              <em className="text-brass font-serif italic">{letter.emphasis}</em>
            </p>
            <p>{letter.project}</p>
            <p className="font-serif italic text-ink">{letter.pledge}</p>
            <p>{letter.closing}</p>
          </article>

          {/* Signature plate */}
          <div className="mt-12 md:mt-14 pt-8 border-t border-ink/15 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6" data-reveal>
            <div>
              <p
                className="font-serif italic text-3xl md:text-4xl text-brass leading-none"
                style={{ fontFeatureSettings: '"ss01"' }}
              >
                Patrick Barrett
              </p>
              <p className="mt-3 font-sans text-[11px] tracking-[0.22em] uppercase text-ink/70">
                Founder &amp; Managing Partner &middot; Thane &amp; Reeve
              </p>
            </div>
            <p className="font-serif italic text-ink/65 text-sm md:text-base max-w-xs sm:text-right">
              Cambridge zoning attorney &middot; developer &middot;
              Investment Committee chair
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
