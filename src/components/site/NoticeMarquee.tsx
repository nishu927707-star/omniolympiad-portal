const NOTICES = [
  "🔔 Registrations Open for Omniolympiad 2026-27 | Last Date: 15 Sept 2026 | Register Now →",
  "Examination Window: 10 – 20 October 2026 | OMR-based test conducted at the student's own school",
  "Question papers available in English and Hindi medium for Class 1 to Class 12",
  "National Level Top Prize ₹31,000 with Certificate of Excellence and Felicitation",
];

export function NoticeMarquee() {
  const line = (
    <span className="flex shrink-0 items-center">
      {NOTICES.map((notice) => (
        <span key={notice} className="flex items-center">
          <span className="px-6 text-sm text-primary-foreground/95">{notice}</span>
          <span className="h-3.5 w-px bg-primary-foreground/35" aria-hidden="true" />
        </span>
      ))}
    </span>
  );

  return (
    <div className="group overflow-hidden border-y border-primary-dark/40 bg-primary py-2.5">
      <div className="marquee-track group-hover:[animation-play-state:paused]">
        {line}
        {line}
      </div>
    </div>
  );
}
