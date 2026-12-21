import { ChevronDown } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

interface FAQ {
  question: string;
  answer: string;
}

interface Props {
  faqs: FAQ[];
  title?: string;
  label?: string;
}

export default function FAQSection({
  faqs,
  title = "Questions from partners",
  label = "Notes",
}: Props) {
  const sectionRef = useScrollReveal<HTMLElement>();

  return (
    <section className="bg-paper-warm py-24 md:py-32" ref={sectionRef}>
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-3xl mx-auto">
          <div className="mb-16" data-reveal>
            <p className="font-serif italic text-base md:text-lg text-brass mb-4">
              {label}
            </p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-ink leading-[1.2] tracking-tight">
              {title}
            </h2>
          </div>
          <div data-reveal>
            <div className="border-t border-ink/15">
              {faqs.map(({ question, answer }) => (
                <details key={question} name="questions" className="group border-b border-ink/15">
                  <summary className="flex cursor-pointer list-none items-center justify-between py-6 font-serif text-lg md:text-xl text-ink font-normal hover:text-brass [&::-webkit-details-marker]:hidden">
                    {question}
                    <ChevronDown aria-hidden className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="font-sans text-base text-ink/75 font-light leading-[1.8] pb-6 pr-8">{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
