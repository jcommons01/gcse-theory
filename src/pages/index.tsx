import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useMemo, useState } from "react";
import TopBar from "@/components/TopBar";

type SubjectKey = "maths" | "english" | "science";

type SubTopic = {
  id: string;
  title: string;
  description: string;
  href: string;
  icon?: string;
};

type Subject = {
  key: SubjectKey;
  label: string;
  subtitle: string;
  accent: {
    ring: string;
    pill: string;
    glow: string;
    cardTop: string;
    tabActive: string;
  };
  subtopics: SubTopic[];
};

function isSubjectKey(value: unknown): value is SubjectKey {
  return value === "maths" || value === "english" || value === "science";
}

export default function Home() {
  const router = useRouter();

  const subjects: Subject[] = useMemo(
    () => [
      {
        key: "maths",
        label: "Maths",
        subtitle: "Build confidence with short, clear quizzes.",
        accent: {
          ring: "ring-sky-400/30",
          pill: "bg-sky-500/15 text-sky-100 border-sky-400/30",
          glow: "from-sky-500/35 via-sky-500/0 to-transparent",
          cardTop: "from-sky-500/35 to-transparent",
          tabActive:
            "border-sky-400/40 bg-sky-500/20 shadow-[0_0_0_1px_rgba(56,189,248,0.15)]",
        },
        subtopics: [
          {
            id: "number",
            title: "Number",
            description: "Fractions, percentages, estimation, accuracy.",
            href: "/maths/number",
            icon: "🔢",
          },
          {
            id: "algebra",
            title: "Algebra",
            description: "Equations, expressions, graphs, sequences.",
            href: "/maths/algebra",
            icon: "✖️",
          },
          {
            id: "ratio",
            title: "Ratio, Proportion & Rates",
            description: "Best buys, speed, density, proportion.",
            href: "/maths/ratio-proportion-and-rates",
            icon: "⚖️",
          },
          {
            id: "geometry",
            title: "Geometry & Measures",
            description: "Angles, area, volume, circles, trig.",
            href: "/maths/geometry-and-measures",
            icon: "📐",
          },
          {
            id: "statistics",
            title: "Statistics",
            description: "Averages, charts, graphs, box plots.",
            href: "/maths/statistics",
            icon: "📊",
          },
          {
            id: "probability",
            title: "Probability",
            description: "Rules, sample spaces, tree diagrams.",
            href: "/maths/probability",
            icon: "🎲",
          },
        ],
      },
      {
        key: "english",
        label: "English",
        subtitle: "Reading, writing, SPaG — step-by-step.",
        accent: {
          ring: "ring-fuchsia-400/30",
          pill: "bg-fuchsia-500/15 text-fuchsia-100 border-fuchsia-400/30",
          glow: "from-fuchsia-500/35 via-fuchsia-500/0 to-transparent",
          cardTop: "from-fuchsia-500/35 to-transparent",
          tabActive:
            "border-fuchsia-400/40 bg-fuchsia-500/20 shadow-[0_0_0_1px_rgba(232,121,249,0.15)]",
        },
        subtopics: [
          {
            id: "reading",
            title: "Reading Skills",
            description: "Meaning, inference, language, structure.",
            href: "/english/reading",
            icon: "📖",
          },
          {
            id: "writing",
            title: "Writing Skills",
            description: "Descriptive, narrative, transactional.",
            href: "/english/writing",
            icon: "✍️",
          },
          {
            id: "spag",
            title: "SPaG",
            description: "Punctuation, grammar, sentence fixes.",
            href: "/english/spag",
            icon: "✅",
          },
          {
            id: "techniques",
            title: "Language Techniques",
            description: "Spot techniques and explain effects.",
            href: "/english/techniques",
            icon: "🔎",
          },
        ],
      },
      {
        key: "science",
        label: "Science",
        subtitle: "Split into Biology, Chemistry and Physics.",
        accent: {
          ring: "ring-emerald-400/30",
          pill: "bg-emerald-500/15 text-emerald-100 border-emerald-400/30",
          glow: "from-emerald-500/35 via-emerald-500/0 to-transparent",
          cardTop: "from-emerald-500/35 to-transparent",
          tabActive:
            "border-emerald-400/40 bg-emerald-500/20 shadow-[0_0_0_1px_rgba(52,211,153,0.15)]",
        },
        subtopics: [
          {
            id: "biology",
            title: "Biology",
            description: "Cells, systems, inheritance, ecology.",
            href: "/science/biology",
            icon: "🧬",
          },
          {
            id: "chemistry",
            title: "Chemistry",
            description: "Atoms, bonding, reactions, moles.",
            href: "/science/chemistry",
            icon: "⚗️",
          },
          {
            id: "physics",
            title: "Physics",
            description: "Energy, forces, electricity, space.",
            href: "/science/physics",
            icon: "⚡",
          },
        ],
      },
    ],
    []
  );

  // Default stays maths, but we will sync it from the URL.
  const [active, setActive] = useState<SubjectKey | null>(null);

  // 1) On load/route change: read subject from URL.
  useEffect(() => {
    if (!router.isReady) return;

    const raw = router.query.subject;
    const subjectFromUrl =
      typeof raw === "string" && isSubjectKey(raw) ? raw : "maths";

    setActive(subjectFromUrl);
  }, [router.isReady, router.query.subject]);

  if (active === null) {
    return null; // or a subtle skeleton if you prefer
  }

  const activeSubject = subjects.find((s) => s.key === active) ?? subjects[0];

  // 2) When user clicks a tab: update state + URL (shallow, no full reload).
  const setSubject = (next: SubjectKey) => {
    setActive(next);

    router.replace(
      {
        pathname: "/",
        query: { subject: next },
      },
      undefined,
      { shallow: true }
    );
  };

  return (
    <>
      <Head>
        <title>GCSE Theory | Calm GCSE revision for Maths, English and Science</title>
        <meta
          name="description"
          content="Practise GCSE Maths, English and Science with short, exam-style questions and instant feedback. Build confidence for your GCSEs a few minutes at a time."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <main className="min-h-screen text-white">
        {/* Background */}
        <div className="fixed inset-0 -z-10 bg-[#050A18]" />
        <div className="fixed inset-0 -z-10 bg-gradient-to-b from-[#0B1B4A] via-[#050A18] to-black opacity-90" />
        <div className="fixed -z-10 left-[-120px] top-[-140px] h-[420px] w-[420px] rounded-full bg-blue-500/25 blur-3xl" />
        <div className="fixed -z-10 right-[-140px] top-[80px] h-[420px] w-[420px] rounded-full bg-purple-500/20 blur-3xl" />
        <div className="fixed -z-10 bottom-[-160px] left-[20%] h-[520px] w-[520px] rounded-full bg-cyan-500/15 blur-3xl" />

        {/* Top bar (shared component) */}
        <TopBar />

        {/* Main container */}
        <div className="mx-auto max-w-6xl px-4 py-10 lg:max-w-[1200px] xl:max-w-[1400px]">
          {/* HERO TEXT */}
          <div className="text-center">
            <span
              className={[
                "mx-auto inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs",
                activeSubject.accent.pill,
              ].join(" ")}
            >
              <span className="h-2 w-2 rounded-full bg-white/80" />
              Calm, focused GCSE revision
            </span>

            <h1 className="mx-auto mt-4 max-w-4xl text-3xl font-semibold tracking-tight sm:text-5xl">
              Pass your GCSEs with short, clear quizzes.
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-white/80">
              Practise real exam-style questions for Maths, English and Science with
              instant feedback — a calmer way to revise a few minutes at a time.
            </p>
          </div>

          {/* Subject tabs */}
          <div className="mt-8 flex justify-center">
            <div className="w-full max-w-3xl">
              <div className="grid grid-cols-3 gap-3">
                <SubjectTab
                  label="Maths"
                  active={active === "maths"}
                  activeClass={subjects[0].accent.tabActive}
                  onClick={() => setSubject("maths")}
                />
                <SubjectTab
                  label="English"
                  active={active === "english"}
                  activeClass={subjects[1].accent.tabActive}
                  onClick={() => setSubject("english")}
                />
                <SubjectTab
                  label="Science"
                  active={active === "science"}
                  activeClass={subjects[2].accent.tabActive}
                  onClick={() => setSubject("science")}
                />
              </div>
            </div>
          </div>

          {/* TOPICS */}
          <div className="mt-8">
            <div className="mb-4 text-center">
              <h2 className="text-lg font-semibold tracking-tight">
                {activeSubject.label} topics
              </h2>
              <p className="mt-1 text-sm text-white/60">Tap a card to start</p>
            </div>

            {/* Mobile */}
            <div className="grid gap-4 sm:hidden">
              {activeSubject.subtopics.map((t) => (
                <TopicCard
                  key={t.id}
                  t={t}
                  cardTop={activeSubject.accent.cardTop}
                />
              ))}
            </div>

            {/* Tablet */}
            <div className="hidden sm:flex sm:flex-wrap sm:justify-center sm:gap-4 lg:hidden">
              {activeSubject.subtopics.map((t) => (
                <div key={t.id} className="w-[340px]">
                  <TopicCard t={t} cardTop={activeSubject.accent.cardTop} />
                </div>
              ))}
            </div>

            {/* Desktop */}
            <div className="hidden lg:flex lg:flex-wrap lg:justify-center lg:gap-4">
              {activeSubject.subtopics.map((t) => (
                <div key={t.id} className="w-[280px] xl:w-[300px]">
                  <TopicCard t={t} cardTop={activeSubject.accent.cardTop} />
                </div>
              ))}
            </div>

            <div className="mx-auto mt-8 max-w-5xl rounded-3xl border border-white/10 bg-white/5 p-5 text-sm text-white/80 text-center">
              Tip: Make revision feel lighter — practise little and often here so
              you can walk into your GCSE exams with confidence.
            </div>
          </div>

          {/* What you'll learn */}
          <div className="mt-14 grid gap-8 rounded-3xl border border-white/10 bg-white/5 p-6 text-sm text-white/80 backdrop-blur-xl sm:grid-cols-3 sm:p-8">
            <div>
              <h2 className="text-base font-semibold tracking-tight text-white">Maths</h2>
              <p className="mt-2 text-xs text-white/65">
                Build fluency with the question types that keep coming up in exams.
              </p>
              <ul className="mt-3 space-y-1.5 text-xs text-white/70">
                <li>Number skills: fractions, decimals, percentages, standard form.</li>
                <li>Algebra: equations, graphs, sequences and inequalities.</li>
                <li>Geometry & measures, ratio & proportion, statistics, probability.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-base font-semibold tracking-tight text-white">English</h2>
              <p className="mt-2 text-xs text-white/65">
                Practise the skills examiners look for in every paper.
              </p>
              <ul className="mt-3 space-y-1.5 text-xs text-white/70">
                <li>Reading skills: inference, language and structure questions.</li>
                <li>Writing: descriptive, narrative and transactional practice.</li>
                <li>SPaG and language techniques so answers sound exam-ready.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-base font-semibold tracking-tight text-white">Science</h2>
              <p className="mt-2 text-xs text-white/65">
                Short questions across Biology, Chemistry and Physics.
              </p>
              <ul className="mt-3 space-y-1.5 text-xs text-white/70">
                <li>Biology: cells, systems, inheritance and ecology.</li>
                <li>Chemistry: atoms, bonding, reactions and calculations.</li>
                <li>Physics: energy, forces, electricity and required practicals.</li>
              </ul>
            </div>
          </div>

          {/* How GCSE Theory helps */}
          <div className="mt-12 grid gap-6 text-sm text-white/80 sm:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <h3 className="text-base font-semibold text-white">Bite-sized practice</h3>
              <p className="mt-2 text-xs text-white/70">
                Quick sets of questions you can finish between lessons or in a short
                revision session — no huge, overwhelming papers.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <h3 className="text-base font-semibold text-white">Instant feedback</h3>
              <p className="mt-2 text-xs text-white/70">
                See clear explanations after every question so you know exactly why
                an answer is right (or not quite there yet).
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <h3 className="text-base font-semibold text-white">Free to start</h3>
              <p className="mt-2 text-xs text-white/70">
                Try a selection of questions in every subject for free. When you
                want everything unlocked, upgrade to Pro for £4.99 per month.
              </p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

function SubjectTab({
  label,
  active,
  activeClass,
  onClick,
}: {
  label: string;
  active: boolean;
  activeClass: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "rounded-2xl border px-4 py-3 text-sm font-semibold transition",
        active
          ? activeClass
          : "border-white/10 bg-white/5 text-white/80 hover:bg-white/10",
      ].join(" ")}
    >
      {label}
    </button>
  );
}

function TopicCard({
  t,
  cardTop,
}: {
  t: { id: string; title: string; description: string; href: string; icon?: string };
  cardTop: string;
}) {
  return (
    <Link
      href={t.href}
      className="group relative block h-full overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-xl transition hover:bg-white/10"
    >
      <div className="relative flex h-[170px] flex-col p-5">
        <div
          className={[
            "pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b",
            cardTop,
          ].join(" ")}
        />

        <div className="relative flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-black/20">
            <span className="text-base">{t.icon ?? "📘"}</span>
          </div>

          <div className="min-w-0">
            <h3 className="line-clamp-1 text-base font-semibold">{t.title}</h3>
            <p className="mt-1 line-clamp-2 text-sm text-white/75">
              {t.description}
            </p>
          </div>
        </div>

        <div className="mt-auto pt-3">
          <div className="inline-flex items-center gap-2 text-sm text-white/70 group-hover:text-white">
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
              Start
            </span>
            <span className="opacity-80">→</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
