import { ArrowUp } from "lucide-react";

import { profile } from "@/data/profile";

import { SocialLinks } from "./links";

export function Footer() {
  return (
    <footer className="border-t border-blush bg-lace px-5 py-8 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 text-center md:flex-row md:justify-between md:text-left">
        <div>
          <p className="font-display text-xl font-semibold text-ink">{profile.name}</p>
          <p className="mt-1 text-sm text-brown">{profile.role}</p>
        </div>
        <SocialLinks />
        <a
          href="#home"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-rose-deep hover:underline"
        >
          Back to top
          <ArrowUp className="size-4" aria-hidden="true" />
        </a>
      </div>
      <p className="mx-auto mt-6 max-w-6xl border-t border-blush pt-5 text-center text-sm text-brown md:text-left">
        &copy; {new Date().getFullYear()} {profile.name}. All rights reserved.
      </p>
    </footer>
  );
}
