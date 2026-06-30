import ImageWithFallback from "./ImageWithFallback";
import ScrollReveal from "./ScrollReveal";
import { images } from "@/lib/site";

const Check = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-gold" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12l4 4 10-11" />
  </svg>
);

const Dash = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-bone/30" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round">
    <path d="M6 12h12" />
  </svg>
);

const installer = [
  "Buys in third-party products and fits them",
  "Several suppliers, split responsibility",
  "Limited control over the tested system",
  "Certification rests on someone else's factory",
];

const ate = [
  "Manufactures fire stopping, steel protection, ductwork and curtains",
  "One accredited chain, factory to final fix",
  "Full control of the tested system and its evidence",
  "Accountable for product and installation together",
];

export default function Manufacturer() {
  return (
    <section className="relative overflow-hidden bg-ink-800 py-20 sm:py-28">
      <div className="mx-auto grid max-w-content items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <ScrollReveal className="order-2 lg:order-1">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-bone/10 sm:aspect-[4/3] lg:aspect-[3/4]">
            <ImageWithFallback
              src={images.fabrication}
              alt="In-house fabrication and welding work"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-900/70 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5">
              <p className="eyebrow text-gold/90">In our own facility</p>
              <p className="mt-1 font-display text-lg font-bold text-bone">
                We make it, then we fit it
              </p>
            </div>
          </div>
        </ScrollReveal>

        <div className="order-1 lg:order-2">
          <ScrollReveal>
            <p className="eyebrow text-gold">The difference that matters</p>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tightest text-bone sm:text-4xl">
              Manufacturer, not just installer
            </h2>
            <p className="mt-4 max-w-xl text-bone/65">
              ATE is accredited as a manufacturer across four passive fire
              categories. That is rare — and it changes who is accountable when
              the building is signed off.
            </p>
          </ScrollReveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <ScrollReveal delay={0.06}>
              <div className="h-full rounded-2xl border border-bone/10 bg-ink-900/60 p-6">
                <p className="text-sm font-semibold uppercase tracking-wide text-bone/45">
                  A typical installer
                </p>
                <ul className="mt-4 space-y-3">
                  {installer.map((t) => (
                    <li key={t} className="flex gap-3 text-sm text-bone/55">
                      <Dash />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.12}>
              <div className="h-full rounded-2xl border border-gold/30 bg-gold/[0.06] p-6">
                <p className="text-sm font-semibold uppercase tracking-wide text-gold">
                  ATE Fire Protection
                </p>
                <ul className="mt-4 space-y-3">
                  {ate.map((t) => (
                    <li key={t} className="flex gap-3 text-sm text-bone/85">
                      <Check />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
