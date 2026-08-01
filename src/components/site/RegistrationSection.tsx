import { ArrowRight, CheckCircle2, IndianRupee, Loader2, ShieldCheck } from "lucide-react";
import { useState } from "react";

import { submitRegistration } from "@/lib/olympiad.functions";
import { CLASS_OPTIONS, INDIAN_STATES } from "@/lib/site-config";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

type Fields = {
  student_name: string;
  student_class: string;
  school_name: string;
  state: string;
  district: string;
  city: string;
  parent_name: string;
  phone: string;
  email: string;
  medium: "English" | "Hindi";
};

const EMPTY: Fields = {
  student_name: "",
  student_class: "",
  school_name: "",
  state: "",
  district: "",
  city: "",
  parent_name: "",
  phone: "",
  email: "",
  medium: "English",
};

const STEP_FIELDS: Array<Array<keyof Fields>> = [
  ["student_name", "student_class", "medium"],
  ["school_name", "state", "district", "city"],
  ["parent_name", "phone", "email"],
];

const LABELS: Record<keyof Fields, string> = {
  student_name: "Student Name",
  student_class: "Class",
  medium: "Medium",
  school_name: "School Name",
  state: "State",
  district: "District",
  city: "City",
  parent_name: "Parent / Guardian Name",
  phone: "Mobile Number",
  email: "Email Address",
};

function validate(field: keyof Fields, value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return `${LABELS[field]} is required`;
  if (field === "phone" && !/^[6-9]\d{9}$/.test(trimmed))
    return "Enter a valid 10-digit mobile number";
  if (field === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed))
    return "Enter a valid email address";
  if (trimmed.length < 2) return `${LABELS[field]} is too short`;
  return null;
}

const STEP_LABELS = ["Student Details", "School Details", "Contact & Payment"];

export function RegistrationSection() {
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [reference, setReference] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const setField = (field: keyof Fields, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: validate(field, value) ?? undefined }));
  };

  const validateStep = (current: number) => {
    const next: Partial<Record<keyof Fields, string>> = {};
    for (const field of STEP_FIELDS[current]!) {
      const message = validate(field, values[field]);
      if (message) next[field] = message;
    }
    setErrors((prev) => ({ ...prev, ...next }));
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!validateStep(step)) return;
    if (step < STEP_FIELDS.length - 1) {
      setStep(step + 1);
      return;
    }
    setSubmitting(true);
    setServerError(null);
    try {
      const result = await submitRegistration({ data: values });
      setReference(result.reference);
    } catch (error) {
      setServerError(
        error instanceof Error ? error.message : "Submission failed. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = (field: keyof Fields) =>
    `mt-1.5 w-full rounded-sm border bg-background px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-primary ${
      errors[field] ? "border-destructive" : "border-input"
    }`;

  return (
    <section id="register" className="border-b border-border bg-surface py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading
          eyebrow="Registration"
          title="Register for Omniolympiad 2026-27"
          description="Complete the three-step form below. The examination fee of ₹250 is payable after the details are verified."
        />

        <Reveal delay={100}>
          <div className="mx-auto mt-12 grid max-w-5xl gap-8 lg:grid-cols-[1.4fr_0.6fr]">
            <div className="rounded-lg border border-border bg-card p-6 shadow-soft sm:p-8">
              {reference ? (
                <div className="py-8 text-center">
                  <span className="mx-auto grid size-14 place-items-center rounded-full bg-accent text-primary">
                    <CheckCircle2 className="size-7" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold text-foreground">
                    Registration Recorded
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Your application reference number is
                  </p>
                  <p className="num mt-1 text-lg text-primary">{reference}</p>
                  <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
                    Our examination cell will verify the details and share the payment link and roll
                    number on the registered mobile number and email address.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setReference(null);
                      setValues(EMPTY);
                      setStep(0);
                    }}
                    className="mt-6 rounded-sm border border-primary px-6 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-accent"
                  >
                    Register another student
                  </button>
                </div>
              ) : (
                <>
                  <ol className="grid grid-cols-3 gap-2">
                    {STEP_LABELS.map((label, index) => (
                      <li key={label}>
                        <div
                          className={`h-1 rounded-full transition-colors duration-300 ${
                            index <= step ? "bg-primary" : "bg-border"
                          }`}
                        />
                        <p
                          className={`mt-2 text-[11px] font-semibold tracking-wide uppercase ${
                            index <= step ? "text-primary" : "text-muted-foreground"
                          }`}
                        >
                          {label}
                        </p>
                      </li>
                    ))}
                  </ol>

                  <form onSubmit={handleSubmit} className="mt-7" noValidate>
                    <div className="grid gap-5 sm:grid-cols-2">
                      {STEP_FIELDS[step]!.map((field) => (
                        <div
                          key={field}
                          className={field === "school_name" ? "sm:col-span-2" : undefined}
                        >
                          <label
                            htmlFor={field}
                            className="text-xs font-semibold tracking-wide text-foreground uppercase"
                          >
                            {LABELS[field]}
                          </label>
                          {field === "student_class" ? (
                            <select
                              id={field}
                              value={values[field]}
                              onChange={(e) => setField(field, e.target.value)}
                              className={inputClass(field)}
                            >
                              <option value="">Select class</option>
                              {CLASS_OPTIONS.map((option) => (
                                <option key={option} value={option}>
                                  {option}
                                </option>
                              ))}
                            </select>
                          ) : field === "state" ? (
                            <select
                              id={field}
                              value={values[field]}
                              onChange={(e) => setField(field, e.target.value)}
                              className={inputClass(field)}
                            >
                              <option value="">Select state</option>
                              {INDIAN_STATES.map((option) => (
                                <option key={option} value={option}>
                                  {option}
                                </option>
                              ))}
                            </select>
                          ) : field === "medium" ? (
                            <select
                              id={field}
                              value={values[field]}
                              onChange={(e) => setField(field, e.target.value)}
                              className={inputClass(field)}
                            >
                              <option value="English">English</option>
                              <option value="Hindi">Hindi</option>
                            </select>
                          ) : (
                            <input
                              id={field}
                              type={field === "email" ? "email" : field === "phone" ? "tel" : "text"}
                              inputMode={field === "phone" ? "numeric" : undefined}
                              maxLength={field === "phone" ? 10 : 150}
                              value={values[field]}
                              onChange={(e) => setField(field, e.target.value)}
                              placeholder={
                                field === "phone"
                                  ? "10-digit mobile number"
                                  : field === "email"
                                    ? "name@example.com"
                                    : undefined
                              }
                              className={inputClass(field)}
                            />
                          )}
                          {errors[field] ? (
                            <p className="mt-1.5 text-xs text-destructive">{errors[field]}</p>
                          ) : null}
                        </div>
                      ))}
                    </div>

                    {serverError ? (
                      <p className="mt-5 rounded-sm border border-destructive/40 bg-destructive/5 px-4 py-3 text-sm text-destructive">
                        {serverError}
                      </p>
                    ) : null}

                    <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-border pt-6">
                      {step > 0 ? (
                        <button
                          type="button"
                          onClick={() => setStep(step - 1)}
                          className="rounded-sm border border-border px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
                        >
                          Back
                        </button>
                      ) : null}
                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex items-center gap-2 rounded-sm bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-dark disabled:opacity-70"
                      >
                        {submitting ? (
                          <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                        ) : step === STEP_FIELDS.length - 1 ? (
                          <IndianRupee className="size-4" aria-hidden="true" />
                        ) : (
                          <ArrowRight className="size-4" aria-hidden="true" />
                        )}
                        {step === STEP_FIELDS.length - 1
                          ? "Proceed to Pay ₹250"
                          : "Save & Continue"}
                      </button>
                      <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <ShieldCheck className="size-3.5" aria-hidden="true" />
                        Secured payment gateway · UPI, Cards, Net Banking
                      </p>
                    </div>
                  </form>
                </>
              )}
            </div>

            <aside className="rounded-lg border border-border bg-card p-6">
              <h3 className="text-base font-semibold text-foreground">Fee Summary</h3>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">Examination fee</dt>
                  <dd className="num text-foreground">₹250</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">Certificate &amp; report</dt>
                  <dd className="text-foreground">Included</dd>
                </div>
                <div className="flex justify-between gap-4 border-t border-border pt-3">
                  <dt className="font-semibold text-foreground">Payable</dt>
                  <dd className="num text-primary">₹250</dd>
                </div>
              </dl>
              <ul className="mt-6 space-y-3 border-t border-border pt-5 text-sm text-muted-foreground">
                {[
                  "One registration per student per session",
                  "Roll number issued within 7 working days",
                  "Refund available up to 30 days before the exam",
                ].map((item) => (
                  <li key={item} className="flex gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
