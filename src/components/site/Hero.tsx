import { ArrowRight, Award, Download, FileCheck2, ShieldCheck } from "lucide-react";

import heroImage from "@/assets/hero-illustration.jpg";
import { Countdown } from "./Countdown";
import { CountUp, Reveal } from "./Reveal";

const STATS = [
  { value: 500000, suffix: "+", label: "Students" },
  { value: 10000, suffix: "+", label: "Schools" },
  { value: 12, suffix: "", label: "States" },
  { value: 31000, prefix: "₹", label: "Top Prize" },
];

export function Hero() {
  return (
    <section
      id="home"
      className="hero-gov relative overflow-hidden border-b border-border bg-surface"
    >
      <div className="tricolor-ribbon" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 py-12 lg:px-8 lg:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1.02fr_0.98fr]">
          <div>
            <Reveal delay={0}>
              <span className="inline-flex items-center gap-2 rounded-sm border border-primary/25 bg-card px-3.5 py-1.5 text-xs font-bold tracking-wide text-primary shadow-soft">
                <ShieldCheck className="size-3.5" aria-hidden="true" />
                Session 2026-27 · Registrations Open · Class 1 to 12
              </span>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="mt-5 text-4xl leading-[1.08] font-extrabold text-foreground sm:text-5xl lg:text-6xl">
                Test Your Academic Excellence with Omniolympiad
              </h2>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                A formal national school assessment portal with bilingual papers, OMR-based
                examination, detailed performance reports, certificates, medals and merit rewards.
              </p>
            </Reveal>
            <Reveal delay={300}>
              <div className="mt-7 grid max-w-2xl gap-3 sm:grid-cols-3">
                {["Multi-subject paper", "Hindi & English", "Certificate for all"].map((item) => (
                  <div key={item} className="govt-mini-card">
                    <FileCheck2 className="size-4" />
                    {item}
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={400}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#register"
                  className="pulse-ring inline-flex items-center gap-2 rounded-sm bg-primary px-7 py-3.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary-dark"
                >
                  Register Now <ArrowRight className="size-4" aria-hidden="true" />
                </a>
                <a
                  href="#register"
                  className="inline-flex items-center gap-2 rounded-sm border border-primary bg-card px-7 py-3.5 text-sm font-bold text-primary transition-colors hover:bg-accent"
                >
                  <Download className="size-4" aria-hidden="true" /> Download Brochure
                </a>
              </div>
            </Reveal>
            <Reveal delay={500}>
              <div className="mt-9 max-w-md">
                <Countdown />
              </div>
            </Reveal>
          </div>
          <Reveal delay={200}>
            <div className="govt-hero-panel float-slow relative">
              <div className="absolute -top-4 left-6 z-10 inline-flex items-center gap-2 rounded-sm bg-gold px-4 py-2 text-sm font-extrabold text-ink shadow-lift">
                <Award className="size-4" /> Rewards worth merit recognition
              </div>
              <img
                src={heroImage}
                alt="Omniolympiad students holding certificates, medals and an OMR answer sheet"
                width={1200}
                height={1008}
                className="w-full rounded-sm border-4 border-white bg-card shadow-lift"
              />
              <div className="absolute -bottom-5 right-5 rounded-sm border border-border bg-card px-5 py-4 shadow-lift">
                <p className="text-[11px] font-bold tracking-[0.14em] text-muted-foreground uppercase">
                  Examination Fee
                </p>
                <p className="num mt-1 text-2xl text-primary">₹250 per student</p>
              </div>
            </div>
          </Reveal>
        </div>
        <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {STATS.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 100}>
              <div className="stat-tile card-lift">
                <p className="text-3xl text-primary sm:text-4xl">
                  <CountUp to={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                </p>
                <p className="mt-2 text-xs font-bold tracking-wide text-muted-foreground uppercase">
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
