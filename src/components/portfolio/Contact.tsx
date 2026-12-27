import { Mail } from "lucide-react";

import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

import { Reveal, Rose, SectionHeading, ToBeAdded, btnOff, btnPrimary } from "./decor";
import { socialItems } from "./links";

const display: Record<string, string | null> = {
  GitHub: profile.github,
  LinkedIn: profile.linkedin,
  Email: profile.email,
};

export function Contact() {
  return (
    <section id="contact" className="relative bg-linen px-4 py-24 sm:px-6">
      <div aria-hidden="true" className="lace-h absolute inset-x-0 top-0" />
      <SectionHeading title="Let's Connect!" script="write to me" />
      <Reveal className="relative mx-auto max-w-3xl">
        {/* envelope back + flap */}
        <div aria-hidden="true" className="absolute inset-x-0 top-24 bottom-0 rounded-sm bg-blush shadow-lift sm:inset-x-[-1.5rem]">
          <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-28 w-full">
            <path d="M0 0 50 38 100 0" fill="var(--blush)" stroke="var(--dusty)" strokeWidth="0.5" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>

        <article className="paper-card ruled-paper relative mx-3 mb-10 px-6 pt-9 pb-12 sm:mx-6 sm:px-12">
          <Rose className="absolute -top-6 -right-4 w-16 rotate-12" />
          <p className="font-script text-4xl text-rose-deep">Hello there,</p>
          <p className="mt-4 text-lg leading-[1.85rem] text-ink">
            Have an opportunity or project in mind? I'd love to connect and explore how we can
            create meaningful solutions together.
          </p>

          <ul className="mt-7 space-y-3">
            {socialItems.map(({ label, url, Icon }) => (
              <li key={label} className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-full border border-dusty bg-lace text-rose-deep">
                  <Icon className="size-4.5" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-semibold tracking-[0.14em] text-rose-deep uppercase">
                    {label}
                  </span>
                  {url ? (
                    <a
                      href={url}
                      {...(url.startsWith("mailto:") ? {} : { target: "_blank", rel: "noreferrer" })}
                      className="block truncate text-ink underline underline-offset-4 hover:text-rose-deep"
                    >
                      {display[label]}
                    </a>
                  ) : (
                    <ToBeAdded />
                  )}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            {profile.email ? (
              <a href={`mailto:${profile.email}`} className={btnPrimary}>
                <Mail className="size-4" aria-hidden="true" />
                Contact Me
              </a>
            ) : (
              <button type="button" disabled title="Email to be added" className={cn(btnOff)}>
                <Mail className="size-4" aria-hidden="true" />
                Contact Me
                <span className="sr-only"> (email to be added)</span>
              </button>
            )}
            <p className="font-script text-3xl text-rose-deep">with love, {profile.nickname} ♡</p>
          </div>

          {/* wax seal */}
          <span
            aria-hidden="true"
            className="absolute -bottom-8 left-1/2 -ml-8 flex size-16 items-center justify-center rounded-full bg-rose font-display text-xl font-semibold text-lace italic shadow-lift ring-4 ring-rose-deep/40 ring-inset"
          >
            {profile.initials}
          </span>
        </article>
        <div className="h-16" />
      </Reveal>
    </section>
  );
}
