import { Reveal, useInView } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const STEPS = [
  {
    title: "School Registration",
    text: "The school registers once with its affiliation details and appoints an examination in-charge.",
  },
  {
    title: "Student Enrollment",
    text: "Student details are submitted class-wise, either by the school or directly by the parent.",
  },
  {
    title: "Fee Payment (₹250)",
    text: "The examination fee is paid online per student. A confirmation receipt is issued instantly.",
  },
  {
    title: "Examination Window",
    text: "Sealed OMR question papers are delivered to the school and the test is conducted in October.",
  },
  {
    title: "Result & Certificate",
    text: "Results are published online with a performance report, certificate and award allotment.",
  },
];

export function HowToRegister() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section className="border-b border-border bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading
          eyebrow="Procedure"
          title="How to Register"
          description="Five defined stages from enrollment to felicitation. Schools and parents may both initiate the process."
        />

        <div ref={ref} className="relative mt-14">
          <div
            className="absolute top-6 left-6 hidden h-px w-[calc(100%-3rem)] bg-border lg:block"
            aria-hidden="true"
          />
          <div
            className="absolute top-6 left-6 hidden h-px bg-primary transition-[width] duration-[1600ms] ease-out lg:block"
            style={{ width: inView ? "calc(100% - 3rem)" : "0%" }}
            aria-hidden="true"
          />
          <div
            className="absolute top-0 left-6 h-full w-px bg-border lg:hidden"
            aria-hidden="true"
          />
          <div
            className="absolute top-0 left-6 w-px bg-primary transition-[height] duration-[1600ms] ease-out lg:hidden"
            style={{ height: inView ? "100%" : "0%" }}
            aria-hidden="true"
          />

          <ol className="relative grid gap-8 lg:grid-cols-5 lg:gap-6">
            {STEPS.map((step, index) => (
              <Reveal key={step.title} as="li" delay={index * 120} className="pl-16 lg:pl-0">
                <span className="absolute left-0 grid size-12 place-items-center rounded-full border border-primary bg-background text-base font-semibold text-primary lg:static">
                  <span className="num">{index + 1}</span>
                </span>
                <h3 className="mt-0 text-base font-semibold text-foreground lg:mt-5">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
