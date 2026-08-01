import { Download, Megaphone, Pin, ShieldCheck } from "lucide-react";

import { Reveal } from "./Reveal";

const NOTICES = [
  { title: "Registration open for session 2026-27", type: "Pinned", date: "01 Aug 2026" },
  {
    title: "Last date to submit applications is 15 September 2026",
    type: "New",
    date: "01 Aug 2026",
  },
  {
    title: "Sample OMR sheet and examination guidelines available",
    type: "Circular",
    date: "28 Jul 2026",
  },
];

const DOWNLOADS = ["Brochure", "Syllabus", "Sample OMR", "Exam Guidelines", "Certificate Format"];

export function NoticeBoard() {
  return (
    <section id="downloads" className="border-b border-border bg-card py-12">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 lg:grid-cols-[1.3fr_0.7fr] lg:px-8">
        <Reveal>
          <div className="rounded-[10px] border border-border bg-background p-5">
            <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
              <div>
                <p className="eyebrow">Official Notice Board</p>
                <h2 className="mt-1 text-2xl font-extrabold text-foreground">
                  Latest updates and circulars
                </h2>
              </div>
              <Megaphone className="size-7 text-secondary" aria-hidden="true" />
            </div>
            <div className="mt-4 space-y-3">
              {NOTICES.map((notice) => (
                <article
                  key={notice.title}
                  className="grid gap-3 rounded-[10px] border border-border bg-card p-4 sm:grid-cols-[auto_1fr_auto] sm:items-center"
                >
                  <Pin className="size-4 text-accent" aria-hidden="true" />
                  <div>
                    <h3 className="text-sm font-bold text-foreground">{notice.title}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">Published: {notice.date}</p>
                  </div>
                  <span className="w-fit rounded-full bg-secondary/10 px-3 py-1 text-xs font-bold text-secondary">
                    {notice.type}
                  </span>
                </article>
              ))}
            </div>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className="rounded-[10px] border border-border bg-background p-5">
            <div className="flex items-center gap-2 border-b border-border pb-4">
              <ShieldCheck className="size-5 text-success" aria-hidden="true" />
              <h2 className="text-lg font-extrabold text-foreground">Downloads</h2>
            </div>
            <div className="mt-4 grid gap-3">
              {DOWNLOADS.map((item) => (
                <a
                  key={item}
                  href="#register"
                  className="flex items-center justify-between rounded-[10px] border border-border bg-card px-4 py-3 text-sm font-bold text-foreground hover:border-secondary hover:text-secondary"
                >
                  {item} <Download className="size-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
