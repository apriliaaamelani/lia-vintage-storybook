import { ArrowUp } from "lucide-react";

import { profile } from "@/data/profile";

import { Sprig } from "./decor";
import { SocialLinks } from "./links";

export function Footer() {
  return (
    <footer className="relative border-t border-blush bg-lace px-4 py-8 sm:px-6">
      <div aria-hidden="true" className="lace-h absolute inset-x-0 top-0" />
      <div className="mx-auto flex max-w-xl flex-col items-center gap-3 px-6 py-8 text-center">
        <p className="font-display text-xl text-rose-deep">Made with love by {profile.name} ♡</p>
        <Sprig className="h-5 w-28" />
        <p className="text-sm font-semibold tracking-[0.14em] text-brown uppercase">
          {profile.footerLine}
        </p>
        <SocialLinks className="mt-2" />
        <a
          href="#home"
          className="mt-3 inline-flex items-center gap-2 rounded-full border border-rose bg-lace px-4 py-2 text-sm font-semibold text-rose-deep transition duration-300 hover:-translate-y-0.5 hover:bg-blush"
        >
          <ArrowUp className="size-4" aria-hidden="true" />
          Back to top
        </a>
      </div>
    </footer>
  );
}
