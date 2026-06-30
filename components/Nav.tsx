"use client";

import { useState } from "react";
import Logo from "./Logo";
import { phone } from "@/lib/site";

const links = [
  { label: "Services", href: "#services" },
  { label: "Why ATE", href: "#why" },
  { label: "Compliance", href: "#compliance" },
  { label: "Recent work", href: "#work" },
  { label: "Areas", href: "#areas" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-bone/10 bg-ink-900/85 backdrop-blur supports-[backdrop-filter]:bg-ink-900/70">
      <div className="mx-auto flex h-16 max-w-content items-center justify-between px-5 sm:h-[72px] sm:px-8">
        <Logo />

        <nav className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-bone/70 transition-colors hover:text-bone"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`tel:${phone.replace(/\s/g, "")}`}
            className="hidden text-sm font-semibold text-bone/80 transition-colors hover:text-gold sm:block"
          >
            {phone}
          </a>
          <a
            href="#contact"
            className="hidden rounded-full bg-gold px-4 py-2 text-sm font-semibold text-ink-900 transition-colors hover:bg-gold-light sm:inline-block"
          >
            Request a survey
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="flex h-10 w-10 items-center justify-center rounded-md border border-bone/15 text-bone lg:hidden"
          >
            <span className="sr-only">Menu</span>
            <div className="flex flex-col gap-[5px]">
              <span className={`h-0.5 w-5 bg-bone transition-transform ${open ? "translate-y-[7px] rotate-45" : ""}`} />
              <span className={`h-0.5 w-5 bg-bone transition-opacity ${open ? "opacity-0" : ""}`} />
              <span className={`h-0.5 w-5 bg-bone transition-transform ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
            </div>
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-bone/10 bg-ink-900 lg:hidden">
          <nav className="mx-auto flex max-w-content flex-col px-5 py-3">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-bone/5 py-3 text-base font-medium text-bone/80"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-3 rounded-full bg-gold px-4 py-3 text-center text-base font-semibold text-ink-900"
            >
              Request a survey
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
