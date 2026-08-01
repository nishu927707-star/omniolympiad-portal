import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const TESTIMONIALS = [
  {
    quote:
      "The performance report we received was far more detailed than a school report card. It showed exactly which chapters my daughter needed to revisit.",
    name: "Meenakshi Iyer",
    role: "Parent, Class 6 student",
    school: "Chennai, Tamil Nadu",
    rating: 5,
  },
  {
    quote:
      "Our school has enrolled students for three consecutive sessions. The paper delivery, invigilation guidelines and result timelines have been consistent every year.",
    name: "Dr. R. K. Bhatnagar",
    role: "Principal",
    school: "Vidya Niketan, Bhopal",
    rating: 5,
  },
  {
    quote:
      "I secured the district rank in Class 9 and later mentored the junior batch for the same examination. That mentoring requirement made the award feel earned.",
    name: "Aditi Rathore",
    role: "Awardee, District Level",
    school: "Jodhpur, Rajasthan",
    rating: 5,
  },
  {
    quote:
      "The bilingual paper mattered to us. Students from our Hindi medium sections competed on equal terms with no disadvantage.",
    name: "Suresh Yadav",
    role: "Academic Coordinator",
    school: "Saraswati Vidyalaya, Kanpur",
    rating: 4,
  },
];

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback((next: number) => {
    setIndex((next + TESTIMONIALS.length) % TESTIMONIALS.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % TESTIMONIALS.length), 6000);
    return () => clearInterval(id);
  }, [paused]);

  const active = TESTIMONIALS[index]!;

  return (
    <section className="border-b border-border bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading
          eyebrow="Testimonials"
          title="What Schools, Parents & Students Say"
        />

        <Reveal delay={100}>
          <div
            className="mx-auto mt-12 max-w-3xl"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className="rounded-lg border border-border bg-card p-7 shadow-soft sm:p-10">
              <div className="flex items-center gap-1" aria-label={`${active.rating} out of 5`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`size-4 ${i < active.rating ? "fill-gold text-gold" : "text-border"}`}
                    aria-hidden="true"
                  />
                ))}
              </div>
              <blockquote
                key={index}
                className="mt-5 animate-[fade-in_0.5s_ease] text-lg leading-relaxed text-foreground"
              >
                “{active.quote}”
              </blockquote>
              <div className="mt-7 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 border-t border-border pt-6">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-accent font-semibold text-accent-foreground">
                  {active.name
                    .split(" ")
                    .slice(0, 2)
                    .map((part) => part[0])
                    .join("")}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-foreground">{active.name}</p>
                  <p className="truncate text-sm text-muted-foreground">
                    {active.role} · {active.school}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => go(index - 1)}
                aria-label="Previous testimonial"
                className="grid size-10 place-items-center rounded-full border border-border text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <ChevronLeft className="size-4" aria-hidden="true" />
              </button>
              <div className="flex items-center gap-2">
                {TESTIMONIALS.map((item, i) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => go(i)}
                    aria-label={`Show testimonial ${i + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      i === index ? "w-6 bg-primary" : "w-2 bg-border"
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => go(index + 1)}
                aria-label="Next testimonial"
                className="grid size-10 place-items-center rounded-full border border-border text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <ChevronRight className="size-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
