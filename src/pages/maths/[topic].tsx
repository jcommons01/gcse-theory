import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { useMemo, useState } from "react";
import TopBar from "@/components/TopBar";
import { mathsTopics } from "@/lib/mathsTopics";
import { mathsQuestions } from "@/lib/questions/maths";
import QuestionCountModal from "@/components/QuestionCountModal";
import { useAuth } from "@/context/AuthContext"; // <-- adjust import path if yours differs
import { isSubtopicLocked } from "@/lib/access";

type Accent = {
  ring: string;
  pill: string;
  glow: string;
  cardTop: string;
  tabActive: string;
};

const mathsAccent: Accent = {
  ring: "ring-sky-400/30",
  pill: "bg-sky-500/15 text-sky-100 border-sky-400/30",
  glow: "from-sky-500/35 via-sky-500/0 to-transparent",
  cardTop: "from-sky-500/35 to-transparent",
  tabActive:
    "border-sky-400/40 bg-sky-500/20 shadow-[0_0_0_1px_rgba(56,189,248,0.15)]",
};

const BASE_OPTIONS = [5, 10, 15, 20, 30];

export default function MathsTopicPage() {
  const router = useRouter();
  const { isPro } = useAuth();

  const topicSlug = typeof router.query.topic === "string" ? router.query.topic : "";
  const topic = mathsTopics.find((t) => t.id === topicSlug);

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCount, setSelectedCount] = useState<number>(10);
  const [pendingSubId, setPendingSubId] = useState<string | null>(null);

  const availableForPending = useMemo(() => {
    if (!topicSlug || !pendingSubId) return 0;
    return mathsQuestions?.[topicSlug]?.[pendingSubId]?.length ?? 0;
  }, [topicSlug, pendingSubId]);

  const modalOptions = useMemo(() => {
    if (availableForPending <= 0) return BASE_OPTIONS;
    const filtered = BASE_OPTIONS.filter((n) => n <= availableForPending);
    return filtered.length ? filtered : [availableForPending];
  }, [availableForPending]);

  function goToUpgrade() {
    router.push("/account"); // change to "/pricing" or "/upgrade" if you have one
  }

  function openModalForSubtopic(subId: string) {
    const available = mathsQuestions?.[topicSlug]?.[subId]?.length ?? 0;
    if (available <= 0) return;

    setPendingSubId(subId);

    // pick a sensible default
    const def = available >= 10 ? 10 : available >= 5 ? 5 : Math.max(1, available);
    setSelectedCount(def);

    setModalOpen(true);
  }

  function startQuizFromModal() {
    if (!pendingSubId) return;
    const available = availableForPending;
    if (available <= 0) return;

    const n = Math.max(1, Math.min(selectedCount, available));
    setModalOpen(false);

    router.push(`/maths/${topicSlug}/${pendingSubId}?n=${n}`);
  }

  if (!router.isReady) {
    return (
      <main className="min-h-screen text-white">
        <Background />
        <TopBar />
        <div className="mx-auto max-w-6xl px-4 py-10 lg:max-w-[1200px] xl:max-w-[1400px]">
          <div className="mx-auto max-w-3xl text-center">
            <span
              className={[
                "mx-auto inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs",
                mathsAccent.pill,
              ].join(" ")}
            >
              <span className="h-2 w-2 rounded-full bg-white/80" />
              Maths topics
            </span>
            <h1 className="mx-auto mt-4 max-w-4xl text-3xl font-semibold tracking-tight sm:text-5xl">
              Loading…
            </h1>
          </div>
        </div>
      </main>
    );
  }

  if (!topic) {
    return (
      <>
        <Head>
          <title>Maths | GCSE Theory</title>
        </Head>
        <main className="min-h-screen text-white">
          <Background />
          <TopBar />
          <div className="mx-auto max-w-6xl px-4 py-10 lg:max-w-[1200px] xl:max-w-[1400px]">
            <div className="mx-auto max-w-2xl text-center">
              <span
                className={[
                  "mx-auto inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs",
                  mathsAccent.pill,
                ].join(" ")}
              >
                <span className="h-2 w-2 rounded-full bg-white/80" />
                Maths
              </span>

              <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">
                Topic not found
              </h1>
              <p className="mx-auto mt-4 max-w-xl text-white/75">
                That topic link doesn’t exist yet. Go back to Maths and pick a topic.
              </p>

              <div className="mt-8 flex items-center justify-center gap-3">
                <Link
                  href="/?subject=maths"
                  className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold hover:bg-white/10"
                >
                  ← Back to main topics
                </Link>
              </div>
            </div>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <Head>
        <title>{topic.title} | GCSE Theory</title>
        <meta name="description" content={`GCSE Maths: ${topic.title} subtopics and quizzes.`} />
      </Head>

      <main className="min-h-screen text-white">
        <Background />
        <TopBar />

        <QuestionCountModal
          open={modalOpen}
          options={modalOptions}
          selected={selectedCount}
          onSelect={setSelectedCount}
          onClose={() => setModalOpen(false)}
          onStart={startQuizFromModal}
          title="Start quiz"
          subtitle="Choose how many questions you want"
        />

        <div className="mx-auto max-w-6xl px-4 py-10 lg:max-w-[1200px] xl:max-w-[1400px]">
          <div className="text-center">
            <span
              className={[
                "mx-auto inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs",
                mathsAccent.pill,
              ].join(" ")}
            >
              <span className="h-2 w-2 rounded-full bg-white/80" />
              Maths · {topic.title}
            </span>

            <h1 className="mx-auto mt-4 max-w-4xl text-3xl font-semibold tracking-tight sm:text-5xl">
              {topic.title}
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-white/80">{topic.description}</p>

            <div className="mt-6 flex items-center justify-center gap-3">
              <Link
                href="/?subject=maths"
                className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold hover:bg-white/10"
              >
                ← Main topics
              </Link>
            </div>
          </div>

          <div className="mt-10">
            <div className="mb-4 text-center">
              <h2 className="text-lg font-semibold tracking-tight">Subtopics</h2>
              <p className="mt-1 text-sm text-white/60">Tap a subtopic to start</p>
            </div>

            <div className="grid gap-4 sm:hidden">
              {topic.subtopics.map((s, idx) => {
                const locked = isSubtopicLocked({
                  isPro,
                  subject: "maths",
                  topicId: topic.id,
                  subtopicIndex: idx,
                });

                return (
                  <SubtopicCard
                    key={s.id}
                    sub={s}
                    cardTop={mathsAccent.cardTop}
                    questionCount={mathsQuestions?.[topic.id]?.[s.id]?.length ?? 0}
                    locked={locked}
                    onUpgrade={goToUpgrade}
                    onStart={() => openModalForSubtopic(s.id)}
                  />
                );
              })}
            </div>

            <div className="hidden sm:flex sm:flex-wrap sm:justify-center sm:gap-4 lg:hidden">
              {topic.subtopics.map((s, idx) => {
                const locked = isSubtopicLocked({
                  isPro,
                  subject: "maths",
                  topicId: topic.id,
                  subtopicIndex: idx,
                });

                return (
                  <div key={s.id} className="w-[340px]">
                    <SubtopicCard
                      sub={s}
                      cardTop={mathsAccent.cardTop}
                      questionCount={mathsQuestions?.[topic.id]?.[s.id]?.length ?? 0}
                      locked={locked}
                      onUpgrade={goToUpgrade}
                      onStart={() => openModalForSubtopic(s.id)}
                    />
                  </div>
                );
              })}
            </div>

            <div className="hidden lg:flex lg:flex-wrap lg:justify-center lg:gap-4">
              {topic.subtopics.map((s, idx) => {
                const locked = isSubtopicLocked({
                  isPro,
                  subject: "maths",
                  topicId: topic.id,
                  subtopicIndex: idx,
                });

                return (
                  <div key={s.id} className="w-[280px] xl:w-[300px]">
                    <SubtopicCard
                      sub={s}
                      cardTop={mathsAccent.cardTop}
                      questionCount={mathsQuestions?.[topic.id]?.[s.id]?.length ?? 0}
                      locked={locked}
                      onUpgrade={goToUpgrade}
                      onStart={() => openModalForSubtopic(s.id)}
                    />
                  </div>
                );
              })}
            </div>

            <div className="mx-auto mt-8 max-w-5xl rounded-3xl border border-white/10 bg-white/5 p-5 text-sm text-white/80 text-center">
              Tip: We’ll start with short quizzes for each subtopic — then add mixed-topic and exam-style sets.
            </div>
          </div>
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

function SubtopicCard({
  sub,
  cardTop,
  onStart,
  questionCount,
  locked,
  onUpgrade,
}: {
  sub: { id: string; title: string; description: string };
  cardTop: string;
  onStart: () => void;
  questionCount: number;
  locked: boolean;
  onUpgrade: () => void;
}) {
  const noQuestions = questionCount === 0;
  const disabled = noQuestions;

  const showLocked = locked && !disabled;

  return (
    <button
      type="button"
      onClick={() => {
        if (disabled) return;
        if (showLocked) {
          onUpgrade();
          return;
        }
        onStart();
      }}
      disabled={disabled}
      className={[
        "group relative block h-full w-full overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-xl transition",
        disabled ? "opacity-50 cursor-not-allowed" : "hover:bg-white/10",
        showLocked ? "opacity-70" : "",
      ].join(" ")}
    >
      <div className="relative flex h-[170px] flex-col p-5 text-left">
        <div
          className={[
            "pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b",
            cardTop,
          ].join(" ")}
        />

        <div className="relative flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-black/20">
            <span className="text-base">📘</span>
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <h3 className="line-clamp-1 text-base font-semibold">{sub.title}</h3>

              {showLocked && (
                <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-black/40 px-2.5 py-1 text-[11px] leading-none text-white/90">
                  <span className="text-[11px]">🔒</span>
                  <span>Pro</span>
                </span>
              )}
            </div>

            <p className="mt-1 line-clamp-2 text-sm text-white/75">{sub.description}</p>
          </div>
        </div>

        <div className="mt-auto pt-3">
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs text-white/50">
              {questionCount} question{questionCount === 1 ? "" : "s"}
            </span>

            <span
              className={[
                "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm transition",
                disabled
                  ? "border-white/10 bg-white/5 opacity-40"
                  : showLocked
                  ? "border-white/10 bg-white/5 text-white/80 group-hover:bg-white/10"
                  : "border-white/10 bg-white/5 text-white/70 group-hover:text-white group-hover:bg-white/10",
              ].join(" ")}
            >
              {showLocked ? "Unlock" : "Start"} <span className="opacity-80">→</span>
            </span>
          </div>
        </div>
      </div>
    </button>
  );
}
