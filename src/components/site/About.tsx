import { Award, HeartHandshake, Target } from "lucide-react";

import aboutImage from "@/assets/about-illustration.jpg";
import { Reveal } from "./Reveal";

const PILLARS = [
  {
    icon: Target,
    title: "Lead",
    text: "Build confidence and leadership through structured, competitive assessment at the national level.",
  },
  {
    icon: Award,
    title: "Excel",
    text: "Identify and reward genuine academic excellence with merit-based ranks, prizes and certificates.",
  },
  {
    icon: HeartHandshake,
    title: "Pass It On",
    text: "Encourage awardees to mentor juniors in their own school, so achievement is returned to the community.",
  },
];

export function About() {
  return (
    <section id="about" className="border-b border-border bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div>
            <Reveal>
              <p className="eyebrow">About the Olympiad</p>
              <h2 className="mt-3 text-3xl font-semibold text-foreground sm:text-4xl">
                What is Omniolympiad?
              </h2>
              <div className="mt-4 h-px w-24 bg-primary" aria-hidden="true" />
            </Reveal>

            <Reveal delay={100}>
              <p className="mt-6 text-base leading-relaxed text-muted-foreground">
                Omniolympiad is an independently conducted national school Olympiad examination for
                students of Class 1 to Class 12. Conducted annually at the student&apos;s own school
                through a secure, OMR-based paper, the examination assesses conceptual understanding
                across Mathematics, Science, English, General Knowledge and Logical Reasoning rather
                than rote memorisation.
              </p>
            </Reveal>

            <Reveal delay={200}>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                Our mandate is defined by three commitments carried in our motto — Lead, Excel, Pass
                It On. Every participating student receives a performance report; every awardee is
                recognised at a formal felicitation ceremony and is invited to mentor students from
                the junior classes of their school.
              </p>
            </Reveal>

            <div className="mt-8 space-y-4">
              {PILLARS.map((pillar, index) => (
                <Reveal key={pillar.title} delay={300 + index * 100}>
                  <div className="flex gap-4 rounded-md border border-border bg-card p-5 card-lift">
                    <span className="grid size-11 shrink-0 place-items-center rounded-sm bg-accent text-accent-foreground">
                      <pillar.icon className="size-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-base font-semibold text-foreground">{pillar.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {pillar.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={150}>
            <img
              src={aboutImage}
              alt="Teacher mentoring Omniolympiad students around a study table"
              width={1008}
              height={800}
              loading="lazy"
              className="w-full rounded-lg border border-border bg-surface shadow-soft"
            />
            <dl className="mt-6 grid grid-cols-2 gap-4">
              {[
                ["Examination Mode", "Offline · OMR based"],
                ["Medium", "English & Hindi"],
                ["Duration", "60 minutes"],
                ["Venue", "Student's own school"],
              ].map(([term, value]) => (
                <div key={term} className="rounded-md border border-border bg-surface px-4 py-3">
                  <dt className="text-[11px] font-semibold tracking-[0.12em] text-muted-foreground uppercase">
                    {term}
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-foreground">{value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
