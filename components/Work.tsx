import ImageWithFallback from "./ImageWithFallback";
import ScrollReveal from "./ScrollReveal";
import { images } from "@/lib/site";

// [A] Illustrative recent-work entries for the demo. Replace with real
// ATE projects, photos and figures before sending to a client.
const projects = [
  {
    sector: "Student accommodation · Colchester",
    scope: "Fire stopping to 240 compartment walls and riser penetrations across nine floors.",
    img: images.projectSite,
  },
  {
    sector: "NHS estate refurbishment",
    scope: "Structural steel protection and fire-damper replacement through live plant areas.",
    img: images.projectPlant,
  },
  {
    sector: "Commercial office · London",
    scope: "Active fire curtains to the atrium and reception openings, integrated with the alarm.",
    img: images.projectTower,
  },
  {
    sector: "Education framework",
    scope: "Fire-door survey, remediation and certification rolled out across multiple sites.",
    img: images.projectFacade,
  },
];

export default function Work() {
  return (
    <section id="work" className="bg-ink-900 py-20 sm:py-28">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <ScrollReveal>
          <div className="max-w-2xl">
            <p className="eyebrow text-gold">Recent work</p>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tightest text-bone sm:text-4xl">
              Specified, installed, signed off
            </h2>
            <p className="mt-4 text-bone/65">
              A sample of the buildings we have kept compliant — from housing
              schemes to hospitals and commercial fit-outs.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {projects.map((p, i) => (
            <ScrollReveal key={p.sector} delay={(i % 2) * 0.06}>
              <article className="group relative overflow-hidden rounded-2xl border border-bone/10">
                <div className="relative aspect-[16/11]">
                  <ImageWithFallback
                    src={p.img}
                    alt={p.sector}
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/40 to-transparent" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="eyebrow text-gold/90">{p.sector}</p>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-bone/85">
                    {p.scope}
                  </p>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
