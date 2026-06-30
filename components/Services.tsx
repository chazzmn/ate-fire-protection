import ScrollReveal from "./ScrollReveal";
import type { ReactNode } from "react";

type Service = {
  title: string;
  body: string;
  icon: ReactNode;
};

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const services: Service[] = [
  {
    title: "Fire stopping",
    body: "Sealing service penetrations, linear gaps and voids so fire and smoke cannot pass between compartments — installed to the tested detail.",
    icon: (
      <svg viewBox="0 0 24 24" {...stroke}>
        <path d="M4 6h16M4 12h16M4 18h16" />
        <path d="M9 3v18M15 3v18" />
      </svg>
    ),
  },
  {
    title: "Fire doors",
    body: "Survey, supply, installation and remedial works to certified door sets, with traceable component records for every leaf.",
    icon: (
      <svg viewBox="0 0 24 24" {...stroke}>
        <rect x="5" y="3" width="14" height="18" rx="1" />
        <path d="M15 12h.5" />
        <path d="M9 3v18" />
      </svg>
    ),
  },
  {
    title: "Structural steel protection",
    body: "Intumescent coatings and board systems that keep steel below failure temperature for the full rated period.",
    icon: (
      <svg viewBox="0 0 24 24" {...stroke}>
        <path d="M3 5h18M3 5l3 14M21 5l-3 14M6 19h12" />
        <path d="M9 5l1.5 14M15 5l-1.5 14" />
      </svg>
    ),
  },
  {
    title: "Ductwork & damper systems",
    body: "Fire-rated ductwork, dampers and penetration seals for mechanical ventilation and smoke-extract routes.",
    icon: (
      <svg viewBox="0 0 24 24" {...stroke}>
        <rect x="3" y="8" width="13" height="8" rx="1" />
        <path d="M16 9l5-2v10l-5-2" />
        <path d="M7 8v8" />
      </svg>
    ),
  },
  {
    title: "Active fire curtains",
    body: "Concealed curtains we manufacture, install and service — closing large openings automatically on alarm.",
    icon: (
      <svg viewBox="0 0 24 24" {...stroke}>
        <path d="M4 4h16" />
        <path d="M6 4v9a2 2 0 0 0 4 0M10 4v13M14 4v9a2 2 0 0 0 4 0" />
      </svg>
    ),
  },
  {
    title: "Surveys & inspections",
    body: "Compliance surveys, fire-stopping audits and condition reports — photographic evidence and a clear action register.",
    icon: (
      <svg viewBox="0 0 24 24" {...stroke}>
        <path d="M9 4h7l3 3v13H5V4h2" />
        <rect x="9" y="3" width="6" height="3" rx="1" />
        <path d="M8 12l2 2 4-4" />
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-grain bg-ink-900 py-20 sm:py-28">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <ScrollReveal>
          <p className="eyebrow text-gold">What we do</p>
          <h2 className="mt-4 max-w-2xl font-display text-3xl font-extrabold leading-tight tracking-tightest text-bone sm:text-4xl">
            Every passive fire discipline, under one accountable roof
          </h2>
          <p className="mt-4 max-w-xl text-bone/65">
            Most contractors sub-let half of this list. We carry all six in
            house, so the detail that gets specified is the detail that gets
            built.
          </p>
        </ScrollReveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <ScrollReveal key={s.title} delay={(i % 3) * 0.06}>
              <article className="group h-full rounded-2xl border border-bone/10 bg-ink-800 p-6 shadow-card transition-colors hover:border-gold/40 sm:p-7">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-gold/30 bg-gold/5 text-gold">
                  <span className="h-5 w-5">{s.icon}</span>
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-bone">
                  {s.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-bone/60">
                  {s.body}
                </p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
