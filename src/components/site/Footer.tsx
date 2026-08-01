import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Mail, Phone, Youtube } from "lucide-react";

import { Logo } from "./Logo";
import { CONTACT } from "@/lib/site-config";

const COLUMNS = [
  {
    title: "Olympiad",
    links: [
      { label: "About", href: "/#about" },
      { label: "Eligibility", href: "/#eligibility" },
      { label: "Subjects & Pattern", href: "/#prizes" },
      { label: "Important Dates", href: "/#faq" },
    ],
  },
  {
    title: "Students",
    links: [
      { label: "Register", href: "/#register" },
      { label: "Check Result", href: "/results" },
      { label: "Gallery", href: "/#gallery" },
      { label: "FAQ", href: "/#faq" },
    ],
  },
  {
    title: "Policies",
    links: [
      { label: "Privacy Policy", href: "/#faq" },
      { label: "Terms of Use", href: "/#faq" },
      { label: "Refund Policy", href: "/#faq" },
      { label: "Contact", href: "/#contact" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-ink text-white/70">
      <div className="mx-auto max-w-7xl px-4 py-14 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <span className="inline-block rounded-sm bg-white px-4 py-3">
              <Logo className="h-14" />
            </span>
            <p className="mt-5 max-w-sm text-sm leading-relaxed">
              Omniolympiad is a privately conducted national school Olympiad examination for Class 1
              to Class 12, held annually in English and Hindi medium.
            </p>
            <div className="mt-5 space-y-2 text-sm">
              <a href={CONTACT.phoneHref} className="flex items-center gap-2 hover:text-white">
                <Phone className="size-3.5" aria-hidden="true" />
                {CONTACT.phone}
              </a>
              <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-2 hover:text-white">
                <Mail className="size-3.5" aria-hidden="true" />
                {CONTACT.email}
              </a>
            </div>
            <div className="mt-5 flex items-center gap-4">
              {[Facebook, Instagram, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="/#contact"
                  aria-label="Omniolympiad social profile"
                  className="grid size-9 place-items-center rounded-sm border border-white/20 transition-colors hover:border-white hover:text-white"
                >
                  <Icon className="size-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            {COLUMNS.map((column) => (
              <div key={column.title}>
                <h3 className="text-sm font-semibold tracking-[0.12em] text-white uppercase">
                  {column.title}
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      {link.href.startsWith("/#") ? (
                        <a href={link.href} className="transition-colors hover:text-white">
                          {link.label}
                        </a>
                      ) : (
                        <Link to={link.href} className="transition-colors hover:text-white">
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-3 border-t border-white/15 pt-6 text-xs sm:grid-cols-[minmax(0,1fr)_auto]">
          <p>© 2026 Omniolympiad. All Rights Reserved.</p>
          <p className="sm:text-right">Last updated: 01 August 2026</p>
        </div>
      </div>
    </footer>
  );
}
