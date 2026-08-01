import { createFileRoute } from "@tanstack/react-router";
import { Download, FileSearch, Loader2, Search } from "lucide-react";
import { useState } from "react";

import { FloatingActions } from "@/components/site/FloatingActions";
import { Footer } from "@/components/site/Footer";
import { Navbar } from "@/components/site/Navbar";
import { NoticeMarquee } from "@/components/site/NoticeMarquee";
import { Reveal } from "@/components/site/Reveal";
import { TopUtilityBar } from "@/components/site/TopUtilityBar";
import { lookupResult } from "@/lib/olympiad.functions";

export const Route = createFileRoute("/results")({
  head: () => ({
    meta: [
      { title: "Check Result | Omniolympiad 2026-27" },
      {
        name: "description",
        content:
          "Enter your Omniolympiad roll number to view your score, national rank, state rank and grade for the 2026-27 session.",
      },
      { property: "og:title", content: "Check Result | Omniolympiad 2026-27" },
      {
        property: "og:description",
        content: "Look up your Omniolympiad score, rank and grade by roll number.",
      },
    ],
  }),
  component: Results,
});

type ResultRow = {
  roll_number: string;
  student_name: string;
  student_class: string;
  school_name: string;
  total_score: number;
  max_score: number;
  national_rank: number;
  state_rank: number;
  grade: string;
};

function Results() {
  const [roll, setRoll] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ResultRow | null>(null);
  const [notFound, setNotFound] = useState(false);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    setNotFound(false);
    setResult(null);
    if (roll.trim().length < 4) {
      setError("Please enter a valid roll number, for example OMN2026001.");
      return;
    }
    setLoading(true);
    try {
      const response = await lookupResult({ data: roll });
      if (response.result) setResult(response.result as ResultRow);
      else setNotFound(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to fetch the result right now.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <TopUtilityBar />
      <Navbar />
      <NoticeMarquee />

      <main className="border-b border-border bg-surface py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-4 lg:px-8">
          <Reveal>
            <p className="eyebrow">Results</p>
            <h1 className="mt-3 text-3xl font-semibold text-foreground sm:text-4xl">
              Check Omniolympiad Result
            </h1>
            <div className="mt-4 h-px w-24 bg-primary" aria-hidden="true" />
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Enter the roll number printed on the student&apos;s admit card. Results for the
              2026-27 session are published on 25 November 2026. Sample roll numbers:
              OMN2026001 – OMN2026005.
            </p>
          </Reveal>

          <Reveal delay={100}>
            <form
              onSubmit={submit}
              noValidate
              className="mt-8 rounded-lg border border-border bg-card p-6 shadow-soft sm:p-8"
            >
              <label
                htmlFor="roll"
                className="text-xs font-semibold tracking-wide text-foreground uppercase"
              >
                Roll Number
              </label>
              <div className="mt-2 grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
                <input
                  id="roll"
                  value={roll}
                  onChange={(e) => setRoll(e.target.value.toUpperCase())}
                  placeholder="OMN2026001"
                  maxLength={24}
                  className="w-full rounded-sm border border-input bg-background px-3.5 py-3 text-sm tracking-wide outline-none transition-colors focus:border-primary"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center justify-center gap-2 rounded-sm bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-dark disabled:opacity-70"
                >
                  {loading ? (
                    <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Search className="size-4" aria-hidden="true" />
                  )}
                  View Result
                </button>
              </div>
              {error ? <p className="mt-3 text-sm text-destructive">{error}</p> : null}
            </form>
          </Reveal>

          {notFound ? (
            <div className="mt-6 flex gap-3 rounded-md border border-border bg-card p-5">
              <FileSearch className="mt-0.5 size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
              <p className="text-sm leading-relaxed text-muted-foreground">
                No result was found against this roll number. Please verify the number on the admit
                card, or contact the examination cell if the discrepancy continues.
              </p>
            </div>
          ) : null}

          {result ? (
            <div className="mt-8 animate-[fade-in_0.4s_ease] overflow-hidden rounded-lg border border-border bg-card shadow-soft">
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-b border-border bg-surface px-6 py-5">
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                    Statement of Marks · 2026-27
                  </p>
                  <h2 className="mt-1 truncate text-xl font-semibold text-foreground">
                    {result.student_name}
                  </h2>
                </div>
                <span className="num shrink-0 rounded-sm bg-gold-soft px-3 py-1.5 text-sm text-foreground">
                  Grade {result.grade}
                </span>
              </div>

              <dl className="grid gap-px bg-border sm:grid-cols-2">
                {[
                  ["Roll Number", result.roll_number],
                  ["Class", result.student_class],
                  ["School", result.school_name],
                  ["Score", `${result.total_score} / ${result.max_score}`],
                  ["National Rank", `#${result.national_rank}`],
                  ["State Rank", `#${result.state_rank}`],
                ].map(([term, value]) => (
                  <div key={term} className="bg-card px-6 py-4">
                    <dt className="text-[11px] font-semibold tracking-[0.12em] text-muted-foreground uppercase">
                      {term}
                    </dt>
                    <dd className="num mt-1 text-sm text-foreground">{value}</dd>
                  </div>
                ))}
              </dl>

              <div className="flex flex-wrap items-center gap-4 border-t border-border px-6 py-5">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 rounded-sm border border-primary px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-accent"
                >
                  <Download className="size-4" aria-hidden="true" />
                  Download Certificate
                </button>
                <p className="text-xs text-muted-foreground">
                  This is a provisional statement. The signed certificate is issued at the
                  felicitation ceremony.
                </p>
              </div>
            </div>
          ) : null}
        </div>
      </main>

      <Footer />
      <FloatingActions />
    </div>
  );
}
