import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useMemo, useState } from "react";

type ResultQuestion = {
  id?: string;
  question: string;
  options: string[];
  correctIndex: number;
  selectedIndex: number; // what the user chose
  isCorrect: boolean;
  explanation?: string;
};

type QuizAttempt = {
  subject?: "maths" | "english" | "science";
  topicId?: string;
  subtopicId?: string;
  title?: string; // optional heading
  total: number;
  correct: number;
  n: number;
  questions: ResultQuestion[];
  // handy routes
  backHref?: string;  // e.g. `/maths/number`
  retryHref?: string; // e.g. `/maths/number/fractions-decimals-percentages?n=10`
};

const STORAGE_KEY = "gcse_latest_quiz_attempt_v1";

export default function ResultsPage() {
  const router = useRouter();
  const [attempt, setAttempt] = useState<QuizAttempt | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) {
      setAttempt(null);
      return;
    }

    try {
      const parsed = JSON.parse(raw) as QuizAttempt;
      setAttempt(parsed);
    } catch {
      setAttempt(null);
    }
  }, []);

  const percent = useMemo(() => {
    if (!attempt) return 0;
    return Math.round((attempt.correct / Math.max(1, attempt.total)) * 100);
  }, [attempt]);

  if (!attempt) {
    return (
      <main className="min-h-screen text-white">
        <Background />
        <TopBar />
        <div className="mx-auto max-w-4xl px-4 py-12 text-center">
          <h1 className="text-3xl font-semibold">No results found</h1>
          <p className="mt-3 text-white/70">
            Finish a quiz first, then you’ll see your results here.
          </p>
          <div className="mt-8 flex items-center justify-center gap-3">
            <Link
              href="/"
              className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold hover:bg-white/10"
            >
              Back to main topics
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <>
      <Head>
        <title>Results | GCSE Theory</title>
      </Head>

      <main className="min-h-screen text-white">
        <Background />
        <TopBar />

        <div className="mx-auto max-w-6xl px-4 py-10 lg:max-w-[1200px] xl:max-w-[1400px]">
          <div className="text-center">
            <span className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80">
              <span className="h-2 w-2 rounded-full bg-white/80" />
              Results
            </span>

            <h1 className="mx-auto mt-4 max-w-4xl text-3xl font-semibold tracking-tight sm:text-5xl">
              Quiz results
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-white/80">
              Score: <span className="font-semibold">{attempt.correct}</span> /{" "}
              <span className="font-semibold">{attempt.total}</span> ({percent}%)
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              {attempt.backHref ? (
                <Link
                  href={attempt.backHref}
                  className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold hover:bg-white/10"
                >
                  ← Back to subtopics
                </Link>
              ) : (
                <Link
                  href="/"
                  className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold hover:bg-white/10"
                >
                  ← Main topics
                </Link>
              )}

              {attempt.retryHref ? (
                <Link
                  href={attempt.retryHref}
                  className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold hover:bg-white/10"
                >
                  Retry same quiz
                </Link>
              ) : null}
            </div>
          </div>

          <div className="mt-10 grid gap-4">
            {attempt.questions.map((q, idx) => (
              <div
                key={q.id ?? idx}
                className="rounded-3xl border border-white/10 bg-white/5 p-5"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h2 className="text-sm text-white/60">Question {idx + 1}</h2>
                    <p className="mt-1 text-base font-semibold">{q.question}</p>
                  </div>

                  <div
                    className={[
                      "shrink-0 rounded-full border px-3 py-1 text-xs font-semibold",
                      q.isCorrect
                        ? "border-emerald-400/30 bg-emerald-500/15 text-emerald-100"
                        : "border-rose-400/30 bg-rose-500/15 text-rose-100",
                    ].join(" ")}
                  >
                    {q.isCorrect ? "Correct" : "Wrong"}
                  </div>
                </div>

                <div className="mt-4 grid gap-2">
                  {q.options.map((opt, i) => {
                    const isSelected = i === q.selectedIndex;
                    const isCorrect = i === q.correctIndex;

                    return (
                      <div
                        key={i}
                        className={[
                          "rounded-2xl border px-4 py-3 text-sm",
                          isCorrect
                            ? "border-emerald-400/25 bg-emerald-500/10"
                            : "border-white/10 bg-black/10",
                          isSelected && !isCorrect ? "ring-1 ring-rose-400/30" : "",
                        ].join(" ")}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-white/90">{opt}</span>

                          <span className="text-xs text-white/60">
                            {isCorrect ? "✅ Correct answer" : isSelected ? "🧠 Your answer" : ""}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {q.explanation ? (
                  <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/80">
                    <span className="font-semibold text-white">Explanation:</span>{" "}
                    {q.explanation}
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}

function TopBar() {
  return (
    <div className="border-b border-white/10 bg-black/10 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 lg:max-w-[1200px] xl:max-w-[1400px]">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          GCSE Theory
        </Link>

        <div className="flex items-center gap-3">
          <Link
            href="/about"
            className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm hover:bg-white/10"
          >
            How it works
          </Link>

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm hover:bg-white/10"
            aria-label="Menu"
            onClick={() => {}}
          >
            ☰
          </button>
        </div>
      </div>
    </div>
  );
}

function Background() {
  return (
    <>
      <div className="fixed inset-0 -z-10 bg-[#050A18]" />
      <div className="fixed inset-0 -z-10 bg-gradient-to-b from-[#0B1B4A] via-[#050A18] to-black opacity-90" />
      <div className="fixed -z-10 left-[-120px] top-[-140px] h-[420px] w-[420px] rounded-full bg-blue-500/25 blur-3xl" />
      <div className="fixed -z-10 right-[-140px] top-[80px] h-[420px] w-[420px] rounded-full bg-purple-500/20 blur-3xl" />
      <div className="fixed -z-10 bottom-[-160px] left-[20%] h-[520px] w-[520px] rounded-full bg-cyan-500/15 blur-3xl" />
    </>
  );
}

// Export the key so Quiz can use it without duplicating strings if you want.
export { STORAGE_KEY };
