import ScrollReveal from "./ScrollReveal";
import { serviceAreas } from "@/lib/site";

const Pin = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-gold" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 21s-6-5.2-6-10a6 6 0 0 1 12 0c0 4.8-6 10-6 10Z" />
    <circle cx="12" cy="11" r="2.2" />
  </svg>
);

export default function ServiceAreas() {
  return (
    <section id="areas" className="bg-ink-900 py-20 sm:py-28">
      <div className="mx-auto grid max-w-content items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.2fr]">
        <ScrollReveal>
          <p className="eyebrow text-gold">Where we work</p>
          <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tightest text-bone sm:text-4xl">
            Based in Colchester. On site across the South East.
          </h2>
          <p className="mt-4 max-w-md text-bone/65">
            Our core patch is Essex, Suffolk and London, with framework and
            project work taking us nationwide. If your building needs surveying,
            we will tell you straight whether it is one for us.
          </p>
          <a
            href="#contact"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold transition-colors hover:text-gold-light"
          >
            Check cover for your site
            <span aria-hidden="true">→</span>
          </a>
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
          <div className="flex flex-wrap gap-2.5">
            {serviceAreas.map((a) => (
              <span
                key={a}
                className="inline-flex items-center gap-2 rounded-full border border-bone/12 bg-ink-800 px-4 py-2.5 text-sm font-medium text-bone/75"
              >
                <Pin />
                {a}
              </span>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
