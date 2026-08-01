import { Loader2, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useState } from "react";

import { CONTACT } from "@/lib/site-config";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Contact() {
  const [state, setState] = useState({ name: "", phone: "", message: "" });
  const [errors, setErrors] = useState<{ name?: string; phone?: string; message?: string }>({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const next: { name?: string; phone?: string; message?: string } = {};
    if (state.name.trim().length < 2) next.name = "Please enter your name";
    if (!/^[6-9]\d{9}$/.test(state.phone.trim()))
      next.phone = "Enter a valid 10-digit mobile number";
    if (state.message.trim().length < 10) next.message = "Please describe your enquiry";
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSent(true);
      setState({ name: "", phone: "", message: "" });
    }, 700);
  };

  const field =
    "mt-1.5 w-full rounded-sm border border-input bg-background px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-primary";

  return (
    <section id="contact" className="border-b border-border bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Examination Cell Enquiry"
          description="For queries on registration, fee payment, papers or results, write to the examination cell or speak to us directly."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <Reveal>
            <form
              onSubmit={submit}
              noValidate
              className="rounded-lg border border-border bg-card p-6 shadow-soft sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-name" className="text-xs font-semibold tracking-wide uppercase">
                    Full Name
                  </label>
                  <input
                    id="c-name"
                    value={state.name}
                    onChange={(e) => setState((s) => ({ ...s, name: e.target.value }))}
                    className={field}
                    maxLength={100}
                  />
                  {errors.name ? (
                    <p className="mt-1.5 text-xs text-destructive">{errors.name}</p>
                  ) : null}
                </div>
                <div>
                  <label htmlFor="c-phone" className="text-xs font-semibold tracking-wide uppercase">
                    Mobile Number
                  </label>
                  <input
                    id="c-phone"
                    inputMode="numeric"
                    maxLength={10}
                    value={state.phone}
                    onChange={(e) => setState((s) => ({ ...s, phone: e.target.value }))}
                    className={field}
                  />
                  {errors.phone ? (
                    <p className="mt-1.5 text-xs text-destructive">{errors.phone}</p>
                  ) : null}
                </div>
              </div>
              <div className="mt-5">
                <label htmlFor="c-message" className="text-xs font-semibold tracking-wide uppercase">
                  Your Enquiry
                </label>
                <textarea
                  id="c-message"
                  rows={5}
                  maxLength={1000}
                  value={state.message}
                  onChange={(e) => setState((s) => ({ ...s, message: e.target.value }))}
                  className={field}
                />
                {errors.message ? (
                  <p className="mt-1.5 text-xs text-destructive">{errors.message}</p>
                ) : null}
              </div>
              <button
                type="submit"
                disabled={sending}
                className="mt-6 inline-flex items-center gap-2 rounded-sm bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-dark disabled:opacity-70"
              >
                {sending ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : null}
                Submit Enquiry
              </button>
              {sent ? (
                <p className="mt-4 text-sm text-primary">
                  Your enquiry has been recorded. Our team will respond within two working days.
                </p>
              ) : null}
            </form>
          </Reveal>

          <Reveal delay={120}>
            <div className="space-y-4">
              <div className="rounded-lg border border-border bg-surface p-6">
                <h3 className="text-base font-semibold text-foreground">Examination Cell</h3>
                <ul className="mt-4 space-y-4 text-sm">
                  <li className="flex gap-3">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    <span className="text-muted-foreground">{CONTACT.address}</span>
                  </li>
                  <li className="flex gap-3">
                    <Phone className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    <a href={CONTACT.phoneHref} className="text-muted-foreground hover:text-primary">
                      {CONTACT.phone}
                    </a>
                  </li>
                  <li className="flex gap-3">
                    <Mail className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    <a
                      href={`mailto:${CONTACT.email}`}
                      className="text-muted-foreground hover:text-primary"
                    >
                      {CONTACT.email}
                    </a>
                  </li>
                </ul>
                <a
                  href={`https://wa.me/${CONTACT.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-sm border border-primary px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-accent"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  Chat on WhatsApp
                </a>
              </div>
              <div className="overflow-hidden rounded-lg border border-border">
                <iframe
                  title="Omniolympiad examination cell location"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=75.77%2C26.88%2C75.85%2C26.94&layer=mapnik"
                  className="h-64 w-full"
                  loading="lazy"
                />
              </div>
              <p className="text-xs text-muted-foreground">
                Office hours: Monday to Saturday, 10:00 AM – 6:00 PM IST.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
