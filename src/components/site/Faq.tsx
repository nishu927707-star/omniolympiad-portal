import { Plus } from "lucide-react";
import { useState } from "react";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const FAQS = [
  {
    q: "What is the examination fee and what does it cover?",
    a: "The fee is ₹250 per student per session. It covers the question paper, OMR sheet, central evaluation, the online performance report and the participation certificate.",
  },
  {
    q: "Which classes are eligible to appear?",
    a: "Students enrolled in Class 1 to Class 12 in any recognised school in India are eligible. Papers are set separately for Class 1-3, 4-6, 7-9 and 10-12.",
  },
  {
    q: "Can a parent register directly without the school?",
    a: "Yes. A parent may complete the registration form on this site. Our examination cell then coordinates with the school for conducting the paper on the scheduled date.",
  },
  {
    q: "In which mode is the examination conducted?",
    a: "The examination is conducted offline at the student's own school on a machine-readable OMR sheet, under the supervision of a school-appointed invigilator.",
  },
  {
    q: "Is the question paper available in Hindi?",
    a: "Yes. Every question is printed in both English and Hindi on the same paper. Students may answer irrespective of their medium of instruction.",
  },
  {
    q: "How are results declared?",
    a: "Results are published on the Results page of this website against the student's roll number, on 25 November 2026. Schools additionally receive a consolidated class-wise report.",
  },
  {
    q: "How are ranks calculated in case of a tie?",
    a: "In case of equal total scores, the student with fewer incorrect responses is ranked higher. If a tie persists, the younger student is ranked higher.",
  },
  {
    q: "What is the refund policy?",
    a: "The fee is refundable in full if a written cancellation request is received at least 30 days before the examination window opens. No refund is processed after the papers are dispatched.",
  },
  {
    q: "Is there negative marking?",
    a: "No. All questions carry equal marks and incorrect responses are not penalised.",
  },
  {
    q: "How can a certificate be obtained again if it is lost?",
    a: "A duplicate digital certificate can be requested from the examination cell using the roll number and registered mobile number, at no additional cost.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="border-b border-border bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading eyebrow="Support" title="Frequently Asked Questions" />

        <div className="mx-auto mt-12 max-w-3xl divide-y divide-border border-y border-border">
          {FAQS.map((faq, index) => {
            const isOpen = open === index;
            return (
              <Reveal key={faq.q} delay={Math.min(index, 5) * 60}>
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-5 text-left"
                  >
                    <span
                      className={`text-base font-semibold transition-colors ${
                        isOpen ? "text-primary" : "text-foreground"
                      }`}
                    >
                      {faq.q}
                    </span>
                    <span
                      className={`grid size-8 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                        isOpen
                          ? "rotate-[135deg] border-primary text-primary"
                          : "border-border text-muted-foreground"
                      }`}
                      aria-hidden="true"
                    >
                      <Plus className="size-4" />
                    </span>
                  </button>
                </h3>
                <div
                  className="grid transition-all duration-300 ease-out"
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <p className="pr-12 pb-5 text-sm leading-relaxed text-muted-foreground">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
