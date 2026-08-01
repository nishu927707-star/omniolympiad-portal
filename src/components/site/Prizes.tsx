import { Award, Medal, School, Trophy } from "lucide-react";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const TIERS = [
  {
    icon: Trophy,
    level: "National Level",
    amount: "₹31,000",
    featured: true,
    items: [
      "Cash award of ₹31,000",
      "Gold medal and Certificate of Excellence",
      "Felicitation at the national ceremony",
      "Mentorship recognition for the school",
    ],
  },
  {
    icon: Medal,
    level: "State / Regional Level",
    amount: "₹11,000",
    featured: false,
    items: [
      "Cash award of ₹11,000",
      "Silver medal and merit certificate",
      "Invitation to the state ceremony",
    ],
  },
  {
    icon: Award,
    level: "District Level",
    amount: "₹5,100",
    featured: false,
    items: ["Cash award of ₹5,100", "Bronze medal and merit certificate", "District topper trophy"],
  },
  {
    icon: School,
    level: "School Level",
    amount: "₹1,100",
    featured: false,
    items: ["Cash award of ₹1,100", "School topper certificate", "Performance analysis report"],
  },
];

export function Prizes() {
  return (
    <section id="prizes" className="border-b border-border bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading
          eyebrow="Awards"
          title="Prizes & Rewards"
          description="Awards are declared at four levels. Every participating student receives a certificate of participation and a subject-wise performance report."
        />

        <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-4">
          {TIERS.map((tier, index) => (
            <Reveal key={tier.level} delay={index * 110}>
              <article
                className={`flex h-full flex-col rounded-md bg-card p-6 card-lift ${
                  tier.featured
                    ? "border-2 border-gold shadow-lift lg:-mt-4 lg:pt-9"
                    : "border border-border"
                }`}
              >
                {tier.featured ? (
                  <span className="mb-4 inline-flex w-fit items-center rounded-full bg-gold-soft px-3 py-1 text-[11px] font-semibold tracking-[0.12em] text-foreground uppercase">
                    Highest Honour
                  </span>
                ) : null}
                <span className="grid size-12 place-items-center rounded-sm bg-gold-soft text-gold">
                  <tier.icon className="size-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-base font-semibold text-foreground">{tier.level}</h3>
                <p className="num mt-2 text-3xl text-primary">{tier.amount}</p>
                <ul className="mt-5 space-y-2.5 border-t border-border pt-5">
                  {tier.items.map((item) => (
                    <li key={item} className="flex gap-2 text-sm leading-relaxed text-muted-foreground">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
                <a
                  href="#register"
                  className={`mt-auto pt-6 text-sm font-semibold ${
                    tier.featured ? "text-primary" : "text-foreground/70"
                  } transition-colors hover:text-primary-dark`}
                >
                  Register to compete →
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
