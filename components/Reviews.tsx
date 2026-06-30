import ScrollReveal from "./ScrollReveal";

// [A] Demo testimonials — replace with real, attributable client quotes.
const reviews = [
  {
    quote:
      "ATE turned up to survey when they said they would, and the evidence pack was the cleanest our building-control officer had seen all year.",
    name: "Site Manager",
    org: "Regional main contractor",
  },
  {
    quote:
      "Knowing the fire curtains and the steel protection came from the same accredited team took a real risk off our handover.",
    name: "Project Manager",
    org: "Commercial fit-out contractor",
  },
  {
    quote:
      "They flagged remedial fire-stopping our previous installer had signed off as complete. That candour is why we kept the framework with them.",
    name: "Compliance Manager",
    org: "Housing association",
  },
];

// [A] Sector band stands in for real client logos — drop logo files in here.
const sectors = [
  "Main contractors",
  "Housing associations",
  "NHS & public estate",
  "Commercial landlords",
  "Education trusts",
];

const Quote = () => (
  <svg viewBox="0 0 24 24" className="h-7 w-7 text-gold/40" fill="currentColor" aria-hidden="true">
    <path d="M10 7H6a3 3 0 0 0-3 3v4h5v-4H6a1 1 0 0 1 1-1h3V7Zm11 0h-4a3 3 0 0 0-3 3v4h5v-4h-2a1 1 0 0 1 1-1h3V7Z" />
  </svg>
);

export default function Reviews() {
  return (
    <section className="bg-ink-800 py-20 sm:py-28">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <ScrollReveal>
          <div className="max-w-2xl">
            <p className="eyebrow text-gold">In their words</p>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tightest text-bone sm:text-4xl">
              The people who sign the building over
            </h2>
          </div>
        </ScrollReveal>

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {reviews.map((r, i) => (
            <ScrollReveal key={r.name + r.org} delay={(i % 3) * 0.06}>
              <figure className="flex h-full flex-col rounded-2xl border border-bone/10 bg-ink-900/60 p-7">
                <Quote />
                <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-bone/80">
                  {r.quote}
                </blockquote>
                <figcaption className="mt-6 border-t border-bone/10 pt-4">
                  <p className="text-sm font-semibold text-bone">{r.name}</p>
                  <p className="text-xs text-bone/50">{r.org}</p>
                </figcaption>
              </figure>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.1}>
          <div className="mt-12 rounded-2xl border border-bone/10 bg-ink-900/40 px-6 py-7">
            <p className="text-center text-xs uppercase tracking-[0.2em] text-bone/40">
              Trusted across
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
              {sectors.map((s) => (
                <span
                  key={s}
                  className="font-display text-sm font-bold tracking-tight text-bone/35 transition-colors hover:text-bone/60 sm:text-base"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
