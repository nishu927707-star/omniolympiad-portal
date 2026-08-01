import { BookOpen, Compass, FlaskConical, GraduationCap } from "lucide-react";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const GROUPS = [
  {
    icon: BookOpen,
    group: "Class 1 – 3",
    subjects: "Mathematics, English, General Awareness",
    pattern: "30 questions · 45 minutes · 1 mark each",
  },
  {
    icon: FlaskConical,
    group: "Class 4 – 6",
    subjects: "Mathematics, Science, English, GK",
    pattern: "40 questions · 60 minutes · 1 mark each",
  },
  {
    icon: Compass,
    group: "Class 7 – 9",
    subjects: "Mathematics, Science, English, Reasoning",
    pattern: "50 questions · 60 minutes · negative marking nil",
  },
  {
    icon: GraduationCap,
    group: "Class 10 – 12",
    subjects: "Mathematics, Science, English, Reasoning, GK",
    pattern: "50 questions · 60 minutes · advanced level set",
  },
];

export function Eligibility() {
  return (
    <section id="eligibility" className="border-b border-border bg-surface py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading
          eyebrow="Eligibility"
          title="Who Can Appear"
          description="Any student enrolled in a recognised school in India may appear through their school. Papers are set separately for each grade group."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {GROUPS.map((group, index) => (
            <Reveal key={group.group} delay={index * 100}>
              <article className="flex h-full flex-col rounded-md border border-border bg-card p-6 card-lift">
                <span className="grid size-12 place-items-center rounded-sm bg-accent text-accent-foreground">
                  <group.icon className="size-5.5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-foreground">{group.group}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  <span className="font-semibold text-foreground">Subjects: </span>
                  {group.subjects}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  <span className="font-semibold text-foreground">Pattern: </span>
                  {group.pattern}
                </p>
                <p className="mt-auto pt-5 text-xs font-semibold tracking-[0.12em] text-primary uppercase">
                  Fee ₹250
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
