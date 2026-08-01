import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Mail, Phone, Youtube } from "lucide-react";

import { CONTACT } from "@/lib/site-config";

export function TopUtilityBar() {
  return (
    <div className="hidden bg-[#071f3a] text-[13px] text-white/85 md:block">
      <div className="mx-auto flex h-10 max-w-7xl items-center justify-between gap-4 px-4 lg:px-8">
        <div className="flex min-w-0 items-center gap-6">
          <span className="font-semibold tracking-wide">भारत सरकार शैली पोर्टल</span>
          <a
            href={CONTACT.phoneHref}
            className="flex shrink-0 items-center gap-2 transition-colors hover:text-white"
          >
            <Phone className="size-3.5" aria-hidden="true" />
            {CONTACT.phone}
          </a>
          <a
            href={`mailto:${CONTACT.email}`}
            className="flex min-w-0 items-center gap-2 transition-colors hover:text-white"
          >
            <Mail className="size-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{CONTACT.email}</span>
          </a>
        </div>
        <div className="flex shrink-0 items-center gap-4">
          <a href="/#register" className="transition-colors hover:text-white">
            Download Brochure
          </a>
          <span className="h-3 w-px bg-white/25" aria-hidden="true" />
          <Link to="/results" className="transition-colors hover:text-white">
            Results / Sample Papers
          </Link>
          <span className="h-3 w-px bg-white/25" aria-hidden="true" />
          <div className="flex items-center gap-3">
            <a
              href="/#contact"
              aria-label="Facebook"
              className="transition-colors hover:text-white"
            >
              <Facebook className="size-3.5" aria-hidden="true" />
            </a>
            <a
              href="/#contact"
              aria-label="Instagram"
              className="transition-colors hover:text-white"
            >
              <Instagram className="size-3.5" aria-hidden="true" />
            </a>
            <a href="/#contact" aria-label="YouTube" className="transition-colors hover:text-white">
              <Youtube className="size-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
