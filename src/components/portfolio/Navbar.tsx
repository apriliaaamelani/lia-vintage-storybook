import { useState } from "react";
import { Menu, X } from "lucide-react";

import { profile } from "@/data/profile";

import { Bow } from "./decor";
import { CvButton } from "./links";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#certifications", label: "Certifications" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40">
      <div className="border-b border-blush bg-ivory/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <a href="#home" className="flex shrink-0 items-center gap-2" aria-label={`${profile.name} — home`}>
            <span className="relative flex size-11 items-center justify-center rounded-full border border-dusty bg-lace font-display text-lg font-semibold text-rose-deep italic shadow-paper">
              {profile.initials}
              <Bow className="absolute -bottom-2 left-1/2 w-6 -translate-x-1/2" />
            </span>
            <span className="hidden font-script text-2xl text-rose-deep sm:inline xl:inline lg:hidden">
              {profile.name}
            </span>
          </a>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="rounded-full px-3 py-1.5 text-[0.95rem] text-ink transition-colors hover:bg-blush hover:text-rose-deep"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <CvButton className="hidden px-4 py-2 sm:inline-flex" />
            <button
              type="button"
              className="flex size-11 items-center justify-center rounded-full border border-dusty bg-lace text-rose-deep lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {open ? (
          <nav id="mobile-menu" aria-label="Mobile" className="border-t border-blush bg-ivory lg:hidden">
            <ul className="mx-auto flex max-w-6xl flex-col px-4 py-3 sm:px-6">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-md px-3 py-2.5 text-ink hover:bg-blush"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="px-3 pt-3 pb-2 sm:hidden">
                <CvButton className="w-full" />
              </li>
            </ul>
          </nav>
        ) : null}
      </div>
      <div aria-hidden="true" className="lace-h pointer-events-none absolute inset-x-0 top-full" />
    </header>
  );
}
