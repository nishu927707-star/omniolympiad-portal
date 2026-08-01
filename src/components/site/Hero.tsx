import { Download, ShieldCheck } from "lucide-react";

import heroImage from "@/assets/hero-illustration.jpg";
import { Countdown } from "./Countdown";
import { CountUp, Reveal } from "./Reveal";

const STATS = [
  { value: 500000, suffix: "+", label: "Students Registered" },
  { value: 10000, suffix: "+", label: "Partner Schools" },
  { value: 12, suffix: "", label: "States Covered" },
  { value: 31000, prefix: "₹", label: "Top National Prize" },
];

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden border-b border-border bg-surface">
      <div
        className="pointer-events-none absolute -top-24 -right-24 size-[28rem] rounded-full border border-primary/15"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-8 -right-8 size-[18rem] rounded-full border border-primary/20"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 -left-24 size-[26rem] rounded-full border border-gold/25"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-14 lg:px-8 lg:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <Reveal delay={0}>
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-accent px-3.5 py-1.5 text-xs font-semibold tracking-wide text-accent-foreground">
                <ShieldCheck className="size-3.5" aria-hidden="true" />
                Session 2026-27 · Registrations Open
              </span>
            </Reveal>

            <Reveal delay={100}>
              <h1 className="mt-5 text-3xl leading-[1.15] font-semibold text-foreground sm:text-4xl lg:text-5xl">
                India&apos;s Most Trusted School Olympiad — Omniolympiad 2026-27
              </h1>
            </Reveal>

            <Reveal delay={200}>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                For students of Class 1st to 12th | English &amp; Hindi Medium | National-Level
                Recognition
              </p>
            </Reveal>

            <Reveal delay={300}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#register"
                  className="pulse-ring inline-flex items-center rounded-sm bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-dark"
                >
                  Register Now
                </a>
                <a
                  href="#register"
                  className="inline-flex items-center gap-2 rounded-sm border border-primary px-7 py-3.5 text-sm font-semibold text-primary transition-colors hover:bg-accent"
                >
                  <Download className="size-4" aria-hidden="true" />
                  Download Brochure
                </a>
              </div>
            </Reveal>

            <Reveal delay={400}>
              <div className="mt-9 max-w-md">
                <Countdown />
              </div>
            </Reveal>
          </div>

          <Reveal delay={200}>
            <div className="float-slow relative">
              <img
                src={heroImage}
                alt="Omniolympiad students holding certificates, medals and an OMR answer sheet"
                width={1200}
                height={1008}
                className="w-full rounded-lg border border-border bg-card shadow-soft"
              />
              <div className="absolute -bottom-5 left-4 rounded-md border border-border bg-card px-4 py-3 shadow-lift sm:left-8">
                <p className="text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                  Examination Fee
                </p>
                <p className="num mt-1 text-xl text-primary">₹250 per student</p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-4 border-t border-border pt-8 lg:grid-cols-4">
          {STATS.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 100}>
              <div className="rounded-md border border-border bg-card px-4 py-5 text-center card-lift">
                <p className="text-2xl text-foreground sm:text-3xl">
                  <CountUp to={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                </p>
                <p className="mt-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  {stat.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
