import { Link } from "@tanstack/react-router";
import { Accessibility, CalendarDays, Languages, Search } from "lucide-react";

import { CONTACT, NAV_LINKS } from "@/lib/site-config";
import { Logo } from "./Logo";

export function InstitutionalHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card shadow-bar">
      <div className="border-b border-border bg-primary text-white">
        <div className="mx-auto flex min-h-10 max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs lg:px-8">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <CalendarDays className="size-3.5" aria-hidden="true" /> Session 2026-27
            </span>
            <span>Last Updated: 01 August 2026</span>
            <span className="hidden sm:inline">Independent Olympiad Organization</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="inline-flex items-center gap-1.5 rounded px-2 py-1 hover:bg-white/10"
            >
              <Languages className="size-3.5" aria-hidden="true" /> English / हिंदी
            </button>
            <button
              type="button"
              className="inline-flex items-center gap-1.5 rounded px-2 py-1 hover:bg-white/10"
            >
              <Accessibility className="size-3.5" aria-hidden="true" /> Accessibility
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-4 px-4 py-4 lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:items-center lg:px-8">
        <a href="/#home" className="flex items-center gap-4">
          <span className="rounded-[10px] border border-border bg-white p-2 shadow-soft">
            <Logo className="h-14 sm:h-16" />
          </span>
          <span className="min-w-0">
            <span className="block text-xs font-bold tracking-[0.18em] text-secondary uppercase">
              National Examination Portal
            </span>
            <span className="mt-1 block text-xl font-extrabold leading-tight text-primary sm:text-2xl">
              Omniolympiad
            </span>
            <span className="mt-1 block text-sm text-muted-foreground">
              Lead · Excel · Pass It On
            </span>
          </span>
        </a>

        <label className="flex h-11 items-center gap-2 rounded-[10px] border border-border bg-background px-3 text-sm text-muted-foreground focus-within:ring-2 focus-within:ring-secondary/25">
          <Search className="size-4" aria-hidden="true" />
          <input
            aria-label="Search portal"
            className="min-w-0 flex-1 bg-transparent outline-none"
            placeholder="Search registration, results, schedule, downloads"
          />
        </label>

        <div className="flex flex-wrap items-center gap-2 lg:justify-end">
          <a
            href={CONTACT.phoneHref}
            className="rounded-[10px] border border-border px-3 py-2 text-xs font-semibold text-primary hover:bg-background"
          >
            Helpdesk: {CONTACT.phone}
          </a>
          <a
            href="/#register"
            className="rounded-[10px] bg-secondary px-4 py-2 text-sm font-bold text-white hover:bg-primary"
          >
            Register Now
          </a>
        </div>
      </div>

      <nav className="border-t border-border bg-card" aria-label="Main navigation">
        <div className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 py-2 lg:px-8">
          {NAV_LINKS.map((link) =>
            link.href.startsWith("/#") ? (
              <a
                key={link.label}
                href={link.href}
                className="whitespace-nowrap rounded px-3 py-2 text-sm font-semibold text-foreground hover:bg-background hover:text-secondary"
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.label}
                to={link.href}
                className="whitespace-nowrap rounded px-3 py-2 text-sm font-semibold text-foreground hover:bg-background hover:text-secondary"
              >
                {link.label}
              </Link>
            ),
          )}
        </div>
      </nav>
    </header>
  );
}
