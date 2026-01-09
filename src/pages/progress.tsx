import Head from "next/head";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import TopBar from "@/components/TopBar";
import { useAuth } from "@/context/AuthContext";
import { db } from "@/lib/firebase";

type ProgressStat = {
  id: string;
  subject?: "maths" | "english" | "science";
  topicId?: string;
  subtopicId?: string;
  attempts: number;
  totalAnswered: number;
  totalCorrect: number;
  lastPercent?: number;
};

export default function ProgressPage() {
  const { user, loading } = useAuth();
  const [progress, setProgress] = useState<ProgressStat[]>([]);
  const [loadingProgress, setLoadingProgress] = useState(false);

  useEffect(() => {
    if (!user?.uid) {
      setProgress([]);
      return;
    }

    let cancelled = false;
    setLoadingProgress(true);

    (async () => {
      try {
        const snap = await getDocs(collection(db, "users", user.uid, "progress"));
        if (cancelled) return;

        const items: ProgressStat[] = [];
        snap.forEach((docSnap) => {
          const data = docSnap.data() as any;
          if (!data) return;
          items.push({
            id: docSnap.id,
            subject: data.subject,
            topicId: data.topicId,
            subtopicId: data.subtopicId,
            attempts: data.attempts ?? 0,
            totalAnswered: data.totalAnswered ?? 0,
            totalCorrect: data.totalCorrect ?? 0,
            lastPercent: data.lastPercent,
          });
        });

        setProgress(items);
      } catch (err) {
        if (process.env.NODE_ENV !== "production") {
          console.error("Error loading quiz progress", err);
        }
        setProgress([]);
      } finally {
        if (!cancelled) setLoadingProgress(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [user?.uid]);

  const grouped = useMemo(() => {
    const bySubject: Record<string, { subject: string; totalAnswered: number; totalCorrect: number }> = {};

    for (const p of progress) {
      const key = p.subject || "other";
      if (!bySubject[key]) {
        bySubject[key] = { subject: key, totalAnswered: 0, totalCorrect: 0 };
      }
      bySubject[key].totalAnswered += p.totalAnswered;
      bySubject[key].totalCorrect += p.totalCorrect;
    }

    return Object.values(bySubject).map((s) => {
      const accuracy = s.totalAnswered > 0 ? s.totalCorrect / s.totalAnswered : 0;
      return { ...s, accuracy };
    });
  }, [progress]);

  const weakest = useMemo(() => {
    if (!progress.length) return [] as Array<ProgressStat & { accuracy: number }>;

    const withAccuracy = progress
      .map((p) => {
        const accuracy =
          p.totalAnswered > 0
            ? p.totalCorrect / p.totalAnswered
            : p.lastPercent !== undefined
            ? p.lastPercent / 100
            : 0;
        return { ...p, accuracy };
      })
      .filter((p) => p.accuracy >= 0 && (p.totalAnswered > 0 || p.lastPercent !== undefined))
      .sort((a, b) => a.accuracy - b.accuracy);

    return withAccuracy.slice(0, 6);
  }, [progress]);

  function labelForAccuracy(acc: number): string {
    if (acc < 0.5) return "Needs work";
    if (acc < 0.8) return "Getting there";
    return "Strong";
  }

  return (
    <>
      <Head>
        <title>Progress | GCSE Theory</title>
      </Head>

      <main className="min-h-screen text-white">
        <Background />
        <TopBar />

        <div className="mx-auto max-w-6xl px-4 py-10 lg:max-w-[1200px] xl:max-w-[1400px]">
          <div className="text-center">
            <span className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Progress
            </span>

            <h1 className="mx-auto mt-4 max-w-4xl text-3xl font-semibold tracking-tight sm:text-5xl">
              See where you&apos;re strongest and where to focus.
            </h1>

            {!user && !loading && (
              <p className="mx-auto mt-4 max-w-2xl text-sm text-white/75">
                Log in to see your saved progress across Maths, English and Science.
              </p>
            )}

            {user && (
              <p className="mx-auto mt-4 max-w-2xl text-sm text-white/75">
                Every time you finish a quiz, we save your score here so you can quickly
                see which topics feel strong and which need more practice.
              </p>
            )}
          </div>

          {user && (
            <>
              <section className="mt-10 grid gap-6 text-sm text-white/80 sm:grid-cols-3">
                {grouped.map((s) => {
                  const accPercent = Math.round(s.accuracy * 100);
                  const subjectLabel =
                    s.subject === "maths"
                      ? "Maths"
                      : s.subject === "english"
                      ? "English"
                      : s.subject === "science"
                      ? "Science"
                      : "Other";

                  return (
                    <div
                      key={s.subject}
                      className="rounded-3xl border border-white/10 bg-white/5 p-5"
                    >
                      <h2 className="text-base font-semibold text-white">{subjectLabel}</h2>
                      <p className="mt-2 text-xs text-white/70">
                        {s.totalAnswered > 0
                          ? `${accPercent}% correct across ${s.totalAnswered} questions.`
                          : "No questions answered yet."}
                      </p>
                    </div>
                  );
                })}

                {!grouped.length && !loadingProgress && (
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-5 text-sm text-white/75">
                    You haven&apos;t answered any questions yet. Start a quiz in Maths,
                    English or Science and your progress will appear here.
                  </div>
                )}
              </section>

              {weakest.length > 0 && (
                <section className="mx-auto mt-10 max-w-5xl rounded-3xl border border-white/10 bg-white/5 p-5 text-sm text-white/80">
                  <h2 className="text-base font-semibold text-white">
                    Topics that need the most work
                  </h2>
                  <p className="mt-1 text-xs text-white/65">
                    These subtopics have the lowest accuracy so far.
                  </p>

                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {weakest.map((p) => {
                      const accPercent = Math.round(p.accuracy * 100);
                      const label = labelForAccuracy(p.accuracy);
                      const subjectLabel = p.subject
                        ? p.subject.charAt(0).toUpperCase() + p.subject.slice(1)
                        : "GCSE";

                      const href =
                        p.subject && p.topicId && p.subtopicId
                          ? `/${p.subject}/${p.topicId}/${p.subtopicId}`
                          : "/";

                      return (
                        <Link
                          key={p.id}
                          href={href}
                          className="block rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-xs hover:bg-black/50"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-semibold text-white">
                              {subjectLabel}
                            </span>
                            <span
                              className="rounded-full px-2 py-0.5 text-[0.65rem] font-medium"
                              style={{
                                backgroundColor:
                                  accPercent < 50
                                    ? "rgba(248,113,113,0.25)"
                                    : accPercent < 80
                                    ? "rgba(251,191,36,0.25)"
                                    : "rgba(16,185,129,0.25)",
                              }}
                            >
                              {label}
                            </span>
                          </div>

                          <p className="mt-1 text-white/70">
                            {p.topicId} · {p.subtopicId}
                          </p>
                          <p className="mt-2 text-white/60">
                            {accPercent}% correct across {p.totalAnswered} questions
                          </p>
                        </Link>
                      );
                    })}
                  </div>

                  {loadingProgress && (
                    <p className="mt-3 text-[0.7rem] text-white/60">
                      Updating your progress       
                    </p>
                  )}
                </section>
              )}
            </>
          )}
        </div>
      </main>
    </>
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
