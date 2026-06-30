import ImageWithFallback from "./ImageWithFallback";
import ScrollReveal from "./ScrollReveal";
import { images } from "@/lib/site";

const stats = [
  { value: "1993", label: "Trading since" },
  { value: "4", label: "Accredited categories" },
  { value: "Manufacturer", label: "Not just installer" },
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="absolute inset-0">
        <ImageWithFallback
          src={images.heroSteel}
          alt="Structural steelwork on a live construction site"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-900/70 via-ink-900/80 to-ink-900" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-900 via-ink-900/55 to-transparent" />
      </div>

      <div className="relative mx-auto flex min-h-[640px] max-w-content flex-col justify-center px-5 py-20 sm:min-h-[82vh] sm:px-8 sm:py-28">
        <div className="max-w-2xl">
          <ScrollReveal>
            <p className="eyebrow flex items-center gap-3 text-gold">
              <span className="h-px w-8 bg-gold" />
              Passive fire protection · Colchester, Essex
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.06}>
            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.05] tracking-tightest text-bone sm:text-5xl lg:text-6xl">
              Fire protection that
              <span className="block text-gold">stands up to scrutiny.</span>
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={0.12}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-bone/75 sm:text-lg">
              Since 1993 we have manufactured and installed fire stopping,
              structural steel protection, ductwork and damper systems, and
              active fire curtains. One accredited team, one chain of
              responsibility — and a job that is audit-ready when the inspector
              arrives.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.18}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full bg-gold px-7 py-3.5 text-base font-semibold text-ink-900 transition-colors hover:bg-gold-light"
              >
                Request a site survey
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center rounded-full border border-bone/25 px-7 py-3.5 text-base font-semibold text-bone transition-colors hover:border-bone/60"
              >
                See what we do
              </a>
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal delay={0.24}>
          <dl className="mt-14 grid max-w-xl grid-cols-3 gap-px overflow-hidden rounded-xl border border-bone/10 bg-bone/10">
            {stats.map((s) => (
              <div key={s.label} className="bg-ink-900/80 px-4 py-5 sm:px-6">
                <dt className="font-display text-xl font-bold text-gold sm:text-2xl">
                  {s.value}
                </dt>
                <dd className="mt-1 text-xs leading-snug text-bone/55 sm:text-sm">
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>
        </ScrollReveal>
      </div>
    </section>
  );
}
