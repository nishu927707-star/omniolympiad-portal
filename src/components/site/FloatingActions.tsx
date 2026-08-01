import { ArrowUp, MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";

import { CONTACT } from "@/lib/site-config";

export function FloatingActions() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className={`grid size-11 place-items-center rounded-full border border-border bg-card text-foreground shadow-soft transition-all duration-300 hover:border-primary hover:text-primary ${
          visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"
        }`}
      >
        <ArrowUp className="size-4" aria-hidden="true" />
      </button>
      <a
        href={`https://wa.me/${CONTACT.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Omniolympiad on WhatsApp"
        className="pulse-ring grid size-13 place-items-center rounded-full bg-primary text-primary-foreground shadow-lift transition-colors hover:bg-primary-dark"
      >
        <MessageCircle className="size-6" aria-hidden="true" />
      </a>
    </div>
  );
}
