import { useEffect, useState } from "react";

import { REGISTRATION_DEADLINE } from "@/lib/site-config";

function remaining(target: number) {
  const diff = Math.max(target - Date.now(), 0);
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff / 3_600_000) % 24),
    minutes: Math.floor((diff / 60_000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function Digit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="relative overflow-hidden rounded-md border border-border bg-card px-3 py-2 shadow-soft sm:px-4 sm:py-3">
        <span
          key={value}
          className="num block animate-[fade-in_0.35s_ease] text-2xl text-foreground sm:text-3xl"
        >
          {String(value).padStart(2, "0")}
        </span>
        <span
          className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-border"
          aria-hidden="true"
        />
      </div>
      <span className="mt-2 text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
        {label}
      </span>
    </div>
  );
}

export function Countdown({ compact = false }: { compact?: boolean }) {
  const target = new Date(REGISTRATION_DEADLINE).getTime();
  const [time, setTime] = useState(() => remaining(target));

  useEffect(() => {
    const id = setInterval(() => setTime(remaining(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  return (
    <div className={compact ? "" : "rounded-lg border border-border bg-surface p-4 sm:p-5"}>
      {!compact ? (
        <p className="mb-3 text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">
          Registration closes in
        </p>
      ) : null}
      <div className="flex items-center gap-2 sm:gap-3">
        <Digit value={time.days} label="Days" />
        <Digit value={time.hours} label="Hours" />
        <Digit value={time.minutes} label="Minutes" />
        <Digit value={time.seconds} label="Seconds" />
      </div>
    </div>
  );
}
