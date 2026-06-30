import Logo from "./Logo";
import { phone, email } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-bone/10 bg-ink-900">
      <div className="mx-auto max-w-content px-5 py-14 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-bone/55">
              Accredited manufacturer and installer of passive fire protection,
              established 1993. Colchester, Essex.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-bone/40">
              Services
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-bone/65">
              <li><a href="#services" className="hover:text-gold">Fire stopping</a></li>
              <li><a href="#services" className="hover:text-gold">Fire doors</a></li>
              <li><a href="#services" className="hover:text-gold">Steel protection</a></li>
              <li><a href="#services" className="hover:text-gold">Ductwork & dampers</a></li>
              <li><a href="#services" className="hover:text-gold">Fire curtains</a></li>
              <li><a href="#services" className="hover:text-gold">Surveys & inspections</a></li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-bone/40">
              Get in touch
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-bone/65">
              <li><a href={`tel:${phone.replace(/\s/g, "")}`} className="hover:text-gold">{phone}</a></li>
              <li><a href={`mailto:${email}`} className="break-all hover:text-gold">{email}</a></li>
              <li className="pt-1 text-bone/45">Colchester, Essex</li>
            </ul>
            <a
              href="#contact"
              className="mt-5 inline-block rounded-full border border-gold/40 px-5 py-2.5 text-sm font-semibold text-gold transition-colors hover:bg-gold hover:text-ink-900"
            >
              Request a survey
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-bone/10 pt-6 text-xs text-bone/35 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} ATE Fire Protection Limited. All rights reserved.</p>
          <p>Passive fire protection · Manufacturer & installer · Since 1993</p>
        </div>
      </div>
    </footer>
  );
}
