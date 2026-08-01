import { Brain, Calculator, Globe2, Languages, Microscope } from "lucide-react";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const SUBJECTS = [
  { icon: Calculator, name: "Mathematics", detail: "Number sense, arithmetic, geometry, data" },
  { icon: Microscope, name: "Science", detail: "Observation-based concepts and application" },
  { icon: Languages, name: "English", detail: "Grammar, comprehension and vocabulary" },
  { icon: Globe2, name: "General Knowledge", detail: "India, world, current affairs, civics" },
  { icon: Brain, name: "Logical Reasoning", detail: "Patterns, series, analytical thinking" },
];

export function Subjects() {
  return (
    <section className="border-b border-border bg-surface py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading
          eyebrow="Syllabus"
          title="Subjects & Examination Pattern"
          description="One combined paper per grade group. Questions are objective type and printed bilingually."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {SUBJECTS.map((subject, index) => (
            <Reveal key={subject.name} delay={index * 90}>
              <div className="h-full rounded-md border border-border bg-card p-5 text-center card-lift">
                <span className="mx-auto grid size-12 place-items-center rounded-full bg-accent text-accent-foreground">
                  <subject.icon className="size-5.5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-sm font-semibold text-foreground">{subject.name}</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  {subject.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <div className="mt-10 grid gap-6 rounded-md border border-border bg-card p-6 sm:grid-cols-3">
            {[
              [
                "OMR-based assessment",
                "Answers are marked on a machine-readable OMR sheet and evaluated centrally.",
              ],
              [
                "Bilingual question paper",
                "Every question appears in both English and Hindi on the same paper.",
              ],
              [
                "No negative marking",
                "All questions carry equal weight. Incorrect answers are not penalised.",
              ],
            ].map(([title, text]) => (
              <div key={title} className="border-l-2 border-primary pl-4">
                <h3 className="text-sm font-semibold text-foreground">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
