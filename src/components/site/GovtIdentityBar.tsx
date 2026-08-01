import { Landmark, Search } from "lucide-react";

import { Logo } from "./Logo";

export function GovtIdentityBar() {
  return (
    <div className="govt-header bg-background">
      <div className="mx-auto grid max-w-7xl gap-5 px-4 py-5 lg:grid-cols-[1fr_auto] lg:px-8">
        <div className="flex items-center gap-4">
          <span className="emblem-mark" aria-hidden="true">
            <Landmark className="size-7" />
          </span>
          <div className="min-w-0">
            <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
              Omniolympiad Examination Authority
            </p>
            <h1 className="mt-1 text-xl font-bold leading-tight text-foreground sm:text-2xl">
              National School Olympiad Portal
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              राष्ट्रीय विद्यालय ओलंपियाड पोर्टल · Session 2026-27
            </p>
          </div>
          <Logo className="ml-auto hidden h-14 sm:block" />
        </div>
        <div className="flex flex-col justify-center gap-3 sm:flex-row sm:items-center lg:justify-end">
          <div className="hidden rounded-sm border border-border bg-surface px-3 py-2 text-xs font-semibold text-muted-foreground sm:block">
            Last updated: 01 Aug 2026
          </div>
          <label className="flex h-10 min-w-64 items-center gap-2 rounded-sm border border-border bg-card px-3 text-sm text-muted-foreground shadow-soft">
            <Search className="size-4" aria-hidden="true" />
            <span>Search information, dates, results</span>
          </label>
        </div>
      </div>
    </div>
  );
}
