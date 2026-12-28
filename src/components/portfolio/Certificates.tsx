import { useState } from "react";
import { Award, ExternalLink, ZoomIn } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { certificates, type Certificate } from "@/data/certificates";
import { cn } from "@/lib/utils";

import { Reveal, SectionHeading, Sprig } from "./decor";

function CertificateImage({ certificate, large }: { certificate: Certificate; large?: boolean }) {
  if (certificate.imageUrl) {
    return (
      <img
        src={certificate.imageUrl}
        alt={`${certificate.name} certificate`}
        loading="lazy"
        className={cn("w-full", large ? "h-auto" : "aspect-[4/3] object-contain")}
      />
    );
  }
  return (
    <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 bg-ivory p-4 text-center">
      <Award className={cn("text-rose", large ? "size-14" : "size-9")} aria-hidden="true" />
      <p className={cn("font-display font-semibold text-ink", large ? "text-2xl" : "text-base")}>
        {certificate.name}
      </p>
      <Sprig className="h-5 w-24" />
      <p className="text-sm text-brown italic">Certificate image to be added</p>
    </div>
  );
}

export function Certificates() {
  const [open, setOpen] = useState<Certificate | null>(null);
  return (
    <section id="certifications" className="bg-paper px-4 py-24 sm:px-6">
      <SectionHeading
        title="My Certificates"
        subtitle="Milestones and achievements from my learning journey."
        script="little milestones"
      />
      <ul className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {certificates.map((certificate, index) => (
          <li key={certificate.name}>
            <Reveal delay={(index % 3) * 90} className="h-full">
              <article className="paper-lift flex h-full flex-col">
                <button
                  type="button"
                  onClick={() => setOpen(certificate)}
                  aria-label={`Enlarge certificate: ${certificate.name}`}
                  className="group relative cursor-pointer overflow-hidden rounded-xl border border-blush bg-lace p-2"
                >
                  <span className="block overflow-hidden rounded-lg">
                    <CertificateImage certificate={certificate} />
                  </span>
                  <span className="absolute right-4 bottom-4 flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground opacity-0 shadow-paper transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <ZoomIn className="size-4" aria-hidden="true" />
                  </span>
                </button>
                <div className="px-1 pt-4 text-center">
                  <h3 className="font-display text-xl font-semibold text-ink">{certificate.name}</h3>
                  <p className="text-brown">{certificate.issuer ?? "Issuer to be added"}</p>
                  <p className="text-sm text-brown italic">
                    {certificate.date ?? "Issue date to be added"}
                  </p>
                  {certificate.credentialUrl ? (
                    <a
                      href={certificate.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-rose-deep underline underline-offset-4"
                    >
                      View credential
                      <ExternalLink className="size-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>

      <Dialog open={open !== null} onOpenChange={(value) => (value ? null : setOpen(null))}>
        <DialogContent className="bg-paper max-h-[90vh] w-[calc(100%-1.5rem)] max-w-3xl overflow-y-auto rounded-sm border-dusty p-6 sm:p-8">
          {open ? (
            <>
              <DialogHeader>
                <DialogTitle className="font-display text-2xl font-semibold text-ink">
                  {open.name}
                </DialogTitle>
                <DialogDescription className="text-brown">
                  {[open.issuer, open.date].filter(Boolean).join(" · ") || "Details to be added"}
                </DialogDescription>
              </DialogHeader>
              <div className="overflow-hidden rounded-xl border border-blush bg-lace p-2">
                <CertificateImage certificate={open} large />
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  );
}
