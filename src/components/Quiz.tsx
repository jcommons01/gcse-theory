import { useMemo, useState } from "react";
import { useRouter } from "next/router";
import { doc, increment, serverTimestamp, setDoc } from "firebase/firestore";
import type { MCQQuestion } from "@/lib/questions/types";
import { db } from "@/lib/firebase";
import { useAuth } from "@/context/AuthContext";

type ResultQuestion = {
  id?: string;
  question: string;
  options: string[];
  correctIndex: number;
  selectedIndex: number;
  isCorrect: boolean;
  explanation?: string;
};

type QuizAttempt = {
  subject?: "maths" | "english" | "science";
  topicId?: string;
  subtopicId?: string;
  total: number;
  correct: number;
  n: number;
  questions: ResultQuestion[];
  backHref?: string;
  retryHref?: string;
};

const STORAGE_KEY = "gcse_latest_quiz_attempt_v1";

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function shuffleOptionsForQuestion(q: MCQQuestion): MCQQuestion {
  const indices = q.options.map((_, i) => i);
  const shuffledIndices = shuffle(indices);
  const shuffledOptions = shuffledIndices.map((i) => q.options[i]);
  const newCorrectIndex = shuffledIndices.indexOf(q.correctIndex);

  return {
    ...q,
    options: shuffledOptions,
    correctIndex: newCorrectIndex,
  };
}

export default function Quiz({
  allQuestions,
  totalQuestions,
  onRestart,
}: {
  allQuestions: MCQQuestion[];
  totalQuestions?: number; // if omitted, we show ALL questions
  onRestart?: () => void;
}) {
  const router = useRouter();
  const { user } = useAuth();

  // Seed forces a full re-shuffle when user retries
  const [seed, setSeed] = useState(0);

  const quizQuestions = useMemo(() => {
    const shuffled = shuffle(allQuestions).map(shuffleOptionsForQuestion);

    const limit =
      typeof totalQuestions === "number" ? totalQuestions : shuffled.length;

    return shuffled.slice(0, Math.min(limit, shuffled.length));
    // seed included so retry reshuffles
  }, [allQuestions, totalQuestions, seed]);

  const [index, setIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  // Track selections for results
  const [answers, setAnswers] = useState<(number | null)[]>([]);

  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = quizQuestions[index];

  const hasAnswered = selectedIndex !== null;
  const isCorrect = hasAnswered && selectedIndex === current.correctIndex;

  function inferSubjectFromPath(path: string): QuizAttempt["subject"] {
    if (path.startsWith("/maths/")) return "maths";
    if (path.startsWith("/english/")) return "english";
    if (path.startsWith("/science/")) return "science";
    return undefined;
  }

  function buildAndStoreAttempt(): QuizAttempt {
    const subject = inferSubjectFromPath(router.asPath);
    const topicId = typeof router.query.topic === "string" ? router.query.topic : undefined;
    const subtopicId =
      typeof router.query.subtopic === "string" ? router.query.subtopic : undefined;

    const n =
      typeof router.query.n === "string"
        ? Math.max(1, parseInt(router.query.n, 10) || quizQuestions.length)
        : quizQuestions.length;

    const resultQuestions: ResultQuestion[] = quizQuestions.map((q, idx) => {
      const selected = answers[idx];
      const selectedSafe =
        typeof selected === "number" ? selected : -1; // should never be -1 if quiz completed properly

      return {
        id: (q as any).id,
        question: q.question,
        options: q.options,
        correctIndex: q.correctIndex,
        selectedIndex: selectedSafe,
        isCorrect: selectedSafe === q.correctIndex,
        explanation: q.explanation,
      };
    });

    const attempt: QuizAttempt = {
      subject,
      topicId,
      subtopicId,
      total: quizQuestions.length,
      correct: score,
      n,
      questions: resultQuestions,
      backHref: subject && topicId ? `/${subject}/${topicId}` : "/",
      retryHref:
        subject && topicId && subtopicId ? `/${subject}/${topicId}/${subtopicId}?n=${n}` : undefined,
    };

    if (typeof window !== "undefined") {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(attempt));
    }

    return attempt;
  }

  async function recordProgress(attempt: QuizAttempt) {
    if (!user?.uid) return;
    if (!attempt.subject || !attempt.topicId || !attempt.subtopicId) return;

    try {
      const key = `${attempt.subject}_${attempt.topicId}_${attempt.subtopicId}`;
      const ref = doc(db, "users", user.uid, "progress", key);

      const percent = Math.round(
        (attempt.correct / Math.max(1, attempt.total)) * 100
      );

      await setDoc(
        ref,
        {
          subject: attempt.subject,
          topicId: attempt.topicId,
          subtopicId: attempt.subtopicId,
          attempts: increment(1),
          totalAnswered: increment(attempt.total),
          totalCorrect: increment(attempt.correct),
          lastScore: attempt.correct,
          lastTotal: attempt.total,
          lastPercent: percent,
          lastAttemptAt: serverTimestamp(),
        },
        { merge: true }
      );
    } catch (err) {
      if (process.env.NODE_ENV !== "production") {
        console.error("Error recording quiz progress", err);
      }
    }
  }

  async function finishQuiz() {
    setFinished(true);
    const attempt = buildAndStoreAttempt();
    await recordProgress(attempt);
    router.push("/results");
  }

  function selectAnswer(i: number) {
    if (hasAnswered) return;
    setSelectedIndex(i);

    // save selection for this question index
    setAnswers((prev) => {
      const next = prev.length ? [...prev] : Array(quizQuestions.length).fill(null);
      next[index] = i;
      return next;
    });

    if (i === current.correctIndex) setScore((s) => s + 1);
  }

  function next() {
    if (!hasAnswered) return;

    if (index >= quizQuestions.length - 1) {
      finishQuiz();
      return;
    }

    setIndex((n) => n + 1);
    setSelectedIndex(null);
  }

  function restart() {
    setSeed((s) => s + 1);
    setIndex(0);
    setSelectedIndex(null);
    setAnswers([]);
    setScore(0);
    setFinished(false);
    onRestart?.();
  }

  if (!allQuestions || allQuestions.length === 0) {
    return (
      <div className="mx-auto max-w-3xl rounded-3xl border border-white/10 bg-white/5 p-6 text-center">
        <h2 className="text-lg font-semibold">No questions yet</h2>
        <p className="mt-2 text-sm text-white/75">
          This subtopic doesn’t have questions added yet.
        </p>
      </div>
    );
  }

  if (!current) return null;

  // We won't render this anymore because we push to /results on finish,
  // but keeping it doesn't hurt if navigation fails for some reason.
  if (finished) {
    return (
      <div className="mx-auto max-w-3xl overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-xl">
        <div className="p-6 text-center">
          <h2 className="text-xl font-semibold">Quiz complete</h2>
          <p className="mt-2 text-white/80">
            You scored <span className="font-semibold">{score}</span> out of{" "}
            <span className="font-semibold">{quizQuestions.length}</span>.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              onClick={restart}
              className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold hover:bg-white/10"
            >
              Retry quiz
            </button>
          </div>
        </div>
      </div>
    );
  }

  const progressText = `Question ${index + 1} of ${quizQuestions.length}`;

  return (
    <div className="mx-auto max-w-3xl overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-xl">
      <div className="p-6">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm text-white/60">{progressText}</p>
          <p className="text-sm text-white/60">Score: {score}</p>
        </div>

        <h2 className="mt-3 text-lg font-semibold">{current.question}</h2>

        <div className="mt-5 grid gap-3">
          {current.options.map((opt, i) => {
            const selected = selectedIndex === i;
            const correct = i === current.correctIndex;

            let cls =
              "rounded-2xl border px-4 py-3 text-left text-sm transition bg-white/5 border-white/10 hover:bg-white/10";

            if (hasAnswered) {
              if (correct)
                cls =
                  "rounded-2xl border px-4 py-3 text-left text-sm bg-emerald-500/15 border-emerald-400/30";
              if (selected && !correct)
                cls =
                  "rounded-2xl border px-4 py-3 text-left text-sm bg-rose-500/15 border-rose-400/30";
            } else if (selected) {
              cls =
                "rounded-2xl border px-4 py-3 text-left text-sm bg-sky-500/15 border-sky-400/30";
            }

            return (
              <button
                key={i}
                type="button"
                onClick={() => selectAnswer(i)}
                className={cls}
              >
                {opt}
              </button>
            );
          })}
        </div>

        <div className="mt-6">
          {hasAnswered ? (
            <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
              <p className="text-sm font-semibold">
                {isCorrect ? "Correct ✅" : "Not quite ❌"}
              </p>
              <p className="mt-2 text-sm text-white/80">{current.explanation}</p>
            </div>
          ) : (
            <div className="rounded-2xl border border-white/10 bg-black/10 p-4">
              <p className="text-sm text-white/70">
                Choose an answer to reveal the explanation.
              </p>
            </div>
          )}
        </div>

        <div className="mt-6 flex items-center justify-end">
          <button
            onClick={next}
            disabled={!hasAnswered}
            className={[
              "rounded-2xl border px-5 py-3 text-sm font-semibold transition",
              hasAnswered
                ? "border-white/10 bg-white/5 hover:bg-white/10"
                : "border-white/10 bg-white/5 opacity-40 cursor-not-allowed",
            ].join(" ")}
          >
            {index === quizQuestions.length - 1 ? "Finish" : "Next"}
          </button>
        </div>
      </div>
    </div>
  );
}
