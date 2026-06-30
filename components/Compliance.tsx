import ScrollReveal from "./ScrollReveal";

// [A] Representative passive-fire accreditation framework for the demo.
// Swap labels for ATE's live schemes and certificate numbers before sending.
const badges = [
  { name: "ASFP", note: "Specialist fire protection member" },
  { name: "Third-party certified", note: "Installer scheme (FIRAS / IFC)" },
  { name: "LPCB", note: "Manufacturer product approval" },
  { name: "ISO 9001", note: "Quality management" },
  { name: "CHAS", note: "Health & safety assessed" },
  { name: "Constructionline", note: "Gold member" },
];

const Shield = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5 text-gold" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3l7 3v5c0 4.4-3 7.6-7 9-4-1.4-7-4.6-7-9V6l7-3Z" />
    <path d="M9 12l2 2 4-4" />
  </svg>
);

export default function Compliance() {
  return (
    <section id="compliance" className="bg-grain bg-ink-800 py-20 sm:py-28">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <ScrollReveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <p className="eyebrow text-gold">Compliance & accreditation</p>
              <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tightest text-bone sm:text-4xl">
                The paperwork holds up to audit
              </h2>
              <p className="mt-4 text-bone/65">
                Accreditation across product manufacture, installation and
                quality — so the evidence pack stands behind the workmanship.
              </p>
            </div>
            <p className="max-w-[16rem] text-xs leading-relaxed text-bone/40">
              Live certificate numbers and scope documents supplied on request.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {badges.map((b, i) => (
            <ScrollReveal key={b.name} delay={(i % 6) * 0.04}>
              <div className="flex h-full flex-col items-center rounded-xl border border-bone/10 bg-ink-900/70 px-4 py-6 text-center transition-colors hover:border-gold/40">
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 bg-gold/5">
                  <Shield />
                </div>
                <p className="mt-3 font-display text-sm font-bold text-bone">
                  {b.name}
                </p>
                <p className="mt-1 text-[11px] leading-snug text-bone/45">
                  {b.note}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
