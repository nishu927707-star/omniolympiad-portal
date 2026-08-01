import { CalendarCheck, CalendarClock, FileText, PartyPopper, PenLine } from "lucide-react";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const DATES = [
  { icon: CalendarCheck, label: "Registration Start", date: "01 June 2026" },
  { icon: CalendarClock, label: "Last Date to Register", date: "15 September 2026" },
  { icon: PenLine, label: "Examination Window", date: "10 – 20 October 2026" },
  { icon: FileText, label: "Result Declaration", date: "25 November 2026" },
  { icon: PartyPopper, label: "Felicitation Ceremony", date: "20 December 2026" },
];

export function ImportantDates() {
  return (
    <section className="border-b border-border bg-surface py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading
          eyebrow="Schedule"
          title="Important Dates"
          description="The examination calendar for the 2026-27 session. Any revision is notified on this page and to registered schools."
        />

        <div className="relative mt-14">
          <div
            className="absolute top-6 left-6 h-full w-px bg-border lg:top-6 lg:left-0 lg:h-px lg:w-full"
            aria-hidden="true"
          />
          <ol className="relative grid gap-8 lg:grid-cols-5">
            {DATES.map((item, index) => (
              <Reveal key={item.label} as="li" delay={index * 130} className="pl-16 lg:pl-0">
                <span className="absolute left-0 grid size-12 place-items-center rounded-full border border-primary bg-background text-primary lg:static">
                  <item.icon className="size-5" aria-hidden="true" />
                </span>
                <p className="num mt-0 text-base text-foreground lg:mt-5">{item.date}</p>
                <p className="mt-1 text-sm text-muted-foreground">{item.label}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
