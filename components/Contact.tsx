"use client";

import { useState } from "react";
import ScrollReveal from "./ScrollReveal";
import { phone, email } from "@/lib/site";

const needs = [
  "Fire stopping",
  "Fire doors",
  "Structural steel protection",
  "Ductwork & dampers",
  "Active fire curtains",
  "Compliance survey",
  "Not sure yet",
];

const field =
  "w-full rounded-lg border border-bone/15 bg-ink-900/70 px-4 py-3 text-sm text-bone placeholder:text-bone/35 focus:border-gold/60 focus:outline-none focus:ring-1 focus:ring-gold/40";

export default function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="bg-grain bg-ink-800 py-20 sm:py-28">
      <div className="mx-auto grid max-w-content items-start gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <ScrollReveal>
          <p className="eyebrow text-gold">Request a site survey</p>
          <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tightest text-bone sm:text-4xl lg:text-[2.7rem]">
            Tell us about the building. We will tell you where it stands.
          </h2>
          <p className="mt-5 max-w-md text-bone/65">
            Send the basics and we will arrange a survey, scope the works and
            come back with a clear, costed proposal — no jargon, no pressure.
          </p>

          <div className="mt-9 space-y-3">
            <a
              href={`tel:${phone.replace(/\s/g, "")}`}
              className="flex items-center gap-4 rounded-xl border border-bone/10 bg-ink-900/50 px-5 py-4 transition-colors hover:border-gold/40"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 bg-gold/5 text-gold">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round"><path d="M5 4h3l2 5-2 1a11 11 0 0 0 5 5l1-2 5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" /></svg>
              </span>
              <span>
                <span className="block text-xs uppercase tracking-wide text-bone/45">Call the office</span>
                <span className="font-display text-lg font-bold text-bone">{phone}</span>
              </span>
            </a>
            <a
              href={`mailto:${email}`}
              className="flex items-center gap-4 rounded-xl border border-bone/10 bg-ink-900/50 px-5 py-4 transition-colors hover:border-gold/40"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 bg-gold/5 text-gold">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg>
              </span>
              <span>
                <span className="block text-xs uppercase tracking-wide text-bone/45">Email a survey request</span>
                <span className="break-all font-display text-base font-bold text-bone">{email}</span>
              </span>
            </a>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="rounded-2xl border border-bone/10 bg-ink-900/70 p-6 shadow-card sm:p-8">
            {sent ? (
              <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-gold">
                  <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l4 4 10-11" /></svg>
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-bone">Request received</h3>
                <p className="mt-2 max-w-xs text-sm text-bone/60">
                  Thanks — a member of the team will be in touch to arrange your
                  survey, usually within one working day.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-6 text-sm font-semibold text-gold hover:text-gold-light"
                >
                  Send another request
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="space-y-4"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-bone/60" htmlFor="name">Name</label>
                    <input id="name" name="name" required className={field} placeholder="Jane Doe" />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-bone/60" htmlFor="company">Company</label>
                    <input id="company" name="company" className={field} placeholder="Acme Construction" />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-bone/60" htmlFor="email">Email</label>
                    <input id="email" name="email" type="email" required className={field} placeholder="you@company.co.uk" />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-bone/60" htmlFor="phone">Phone</label>
                    <input id="phone" name="phone" className={field} placeholder="07000 000000" />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-bone/60" htmlFor="site">Site location</label>
                  <input id="site" name="site" className={field} placeholder="Town or postcode" />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-bone/60" htmlFor="need">What do you need?</label>
                  <select id="need" name="need" className={field} defaultValue="">
                    <option value="" disabled>Select a service</option>
                    {needs.map((n) => (
                      <option key={n} value={n}>{n}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-bone/60" htmlFor="message">Brief detail</label>
                  <textarea id="message" name="message" rows={3} className={`${field} resize-none`} placeholder="Type of building, programme, anything we should know." />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-full bg-gold px-6 py-3.5 text-base font-semibold text-ink-900 transition-colors hover:bg-gold-light"
                >
                  Request a site survey
                </button>
                <p className="text-center text-[11px] text-bone/35">
                  We reply within one working day. No call centres.
                </p>
              </form>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
