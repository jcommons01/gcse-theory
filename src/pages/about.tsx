import Link from "next/link";

export default function About() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="mx-auto max-w-3xl px-4 py-16">
        <Link href="/" className="text-sm text-zinc-300 hover:text-white">
          ← Back
        </Link>

        <h1 className="mt-6 text-3xl font-semibold tracking-tight">How it works</h1>
        <p className="mt-4 text-zinc-300">
          GCSE Theory is built to feel calm, simple, and easy to use.
          Pick a topic, take short quizzes, and get instant feedback.
        </p>

        <div className="mt-10 space-y-4">
          {[
            ["Short quizzes", "Keep momentum without overwhelm."],
            ["Instant feedback", "Learn immediately after each question."],
            ["Clear topics", "No confusing structure."],
          ].map(([title, desc]) => (
            <div
              key={title}
              className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-6"
            >
              <h2 className="text-lg font-medium">{title}</h2>
              <p className="mt-2 text-sm text-zinc-300">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
