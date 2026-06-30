import ScrollReveal from "./ScrollReveal";

const reasons = [
  {
    no: "01",
    title: "Three decades on the tools",
    body: "Established in 1993. Thirty-two years of detailing real buildings under real site conditions — not just quoting them.",
  },
  {
    no: "02",
    title: "One chain of responsibility",
    body: "Manufacture and installation sit under one roof, so there is no finger-pointing between supplier and fitter when it is inspected.",
  },
  {
    no: "03",
    title: "Built for the inspector",
    body: "Tagged installations, photographic records and a clear evidence trail on every job — handed over ready for sign-off.",
  },
  {
    no: "04",
    title: "Specialist, not a sideline",
    body: "Passive fire protection is all we do. It is not a department bolted onto a general building contractor.",
  },
];

export default function WhyATE() {
  return (
    <section id="why" className="bg-ink-900 py-20 sm:py-28">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <ScrollReveal>
          <div className="max-w-2xl">
            <p className="eyebrow text-gold">Why specifiers stay with ATE</p>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tightest text-bone sm:text-4xl">
              Decades of trust, written into the detail
            </h2>
          </div>
        </ScrollReveal>

        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-bone/10 bg-bone/10 sm:grid-cols-2">
          {reasons.map((r, i) => (
            <ScrollReveal key={r.no} delay={(i % 2) * 0.06}>
              <div className="h-full bg-ink-900 p-7 sm:p-9">
                <span className="font-display text-sm font-bold tracking-widest text-gold/70">
                  {r.no}
                </span>
                <h3 className="mt-3 font-display text-xl font-bold text-bone">
                  {r.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-bone/60">
                  {r.body}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
