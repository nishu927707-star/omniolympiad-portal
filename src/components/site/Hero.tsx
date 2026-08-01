import { ArrowRight, Download, FileText, HelpCircle, ListChecks, SearchCheck } from "lucide-react";

import heroImage from "@/assets/hero-illustration.jpg";
import { Countdown } from "./Countdown";
import { CountUp, Reveal } from "./Reveal";

const STATS = [
  { value: 500000, suffix: "+", label: "Students" },
  { value: 10000, suffix: "+", label: "Schools" },
  { value: 12, suffix: "", label: "States" },
  { value: 31000, prefix: "₹", label: "Top Prize" },
];

const QUICK_LINKS = [
  { icon: FileText, label: "Registration", href: "#register" },
  { icon: SearchCheck, label: "Results", href: "/results" },
  { icon: ListChecks, label: "Schedule", href: "#dates" },
  { icon: HelpCircle, label: "Support", href: "#contact" },
];

export function Hero() {
  return (
    <section id="home" className="border-b border-border bg-background py-10 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-[1.08fr_0.92fr]">
          <div>
            <Reveal delay={0}>
              <span className="inline-flex items-center rounded-full border border-border bg-card px-3 py-1 text-xs font-bold tracking-wide text-secondary">
                Independent National School Olympiad · 2026-27
              </span>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="mt-5 max-w-3xl text-4xl leading-tight font-extrabold text-foreground sm:text-5xl lg:text-6xl">
                A premium assessment portal for academic excellence.
              </h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                Omniolympiad helps students from Class 1 to 12 participate in a structured,
                bilingual, multi-subject Olympiad with certificates, performance reports and merit
                recognition.
              </p>
            </Reveal>
            <Reveal delay={300}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#register"
                  className="inline-flex items-center gap-2 rounded-[10px] bg-secondary px-6 py-3 text-sm font-bold text-white shadow-soft hover:bg-primary focus-visible:ring-2 focus-visible:ring-secondary/30 focus-visible:outline-none"
                >
                  Register Now <ArrowRight className="size-4" aria-hidden="true" />
                </a>
                <a
                  href="#downloads"
                  className="inline-flex items-center gap-2 rounded-[10px] border border-border bg-card px-6 py-3 text-sm font-bold text-primary hover:border-secondary hover:text-secondary focus-visible:ring-2 focus-visible:ring-secondary/30 focus-visible:outline-none"
                >
                  <Download className="size-4" aria-hidden="true" /> Download Brochure
                </a>
              </div>
            </Reveal>
            <Reveal delay={400}>
              <div className="mt-8 max-w-md">
                <Countdown />
              </div>
            </Reveal>
          </div>

          <Reveal delay={150}>
            <div className="rounded-[10px] border border-border bg-card p-3 shadow-lift">
              <img
                src={heroImage}
                alt="Students preparing for an Olympiad examination"
                width={1200}
                height={1008}
                className="aspect-[6/5] w-full rounded-[8px] object-cover"
              />
              <div className="grid gap-3 border-t border-border pt-3 sm:grid-cols-2">
                <div className="rounded-[8px] bg-background p-4">
                  <p className="text-xs font-bold text-muted-foreground uppercase">Exam Fee</p>
                  <p className="num mt-1 text-2xl text-primary">₹250</p>
                </div>
                <div className="rounded-[8px] bg-background p-4">
                  <p className="text-xs font-bold text-muted-foreground uppercase">Mode</p>
                  <p className="mt-1 text-sm font-bold text-foreground">Offline · OMR based</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={500}>
          <div className="mt-10 grid gap-4 lg:grid-cols-[1fr_1.25fr]">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2">
              {QUICK_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-center gap-3 rounded-[10px] border border-border bg-card p-4 text-sm font-bold text-foreground shadow-soft hover:border-secondary hover:text-secondary"
                >
                  <item.icon className="size-5 text-secondary" aria-hidden="true" /> {item.label}
                </a>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              {STATS.map((stat, index) => (
                <div
                  key={stat.label}
                  className="rounded-[10px] border border-border bg-card p-4 text-center shadow-soft"
                >
                  <p className="text-2xl font-extrabold text-primary sm:text-3xl">
                    <CountUp to={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                  </p>
                  <p className="mt-1 text-xs font-bold tracking-wide text-muted-foreground uppercase">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
