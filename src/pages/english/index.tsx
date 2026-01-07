import Link from "next/link";

const topics = [
  { id: "reading", name: "Reading Skills", desc: "Meaning, inference, language, structure." },
  { id: "writing", name: "Writing Skills", desc: "Descriptive, narrative, transactional writing." },
  { id: "spag", name: "SPaG", desc: "Punctuation, grammar, sentence accuracy." },
  { id: "techniques", name: "Language Techniques", desc: "Identify and analyse techniques." },
];

export default function EnglishHome() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="mx-auto max-w-5xl px-4 py-12">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-zinc-400">Subject</p>
            <h1 className="mt-1 text-3xl font-semibold tracking-tight">English Language</h1>
            <p className="mt-3 max-w-2xl text-zinc-300">
              Pick a topic and start a quick quiz. We’ll keep it calm and simple.
            </p>
          </div>

          <Link
            href="/"
            className="rounded-xl border border-zinc-800 px-4 py-2 text-sm hover:bg-zinc-900"
          >
            Home
          </Link>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {topics.map((t) => (
            <Link
              key={t.id}
              href={`/english/${t.id}`}
              className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-6 hover:bg-zinc-900/50"
            >
              <h2 className="text-lg font-medium">{t.name}</h2>
              <p className="mt-2 text-sm text-zinc-300">{t.desc}</p>
              <p className="mt-4 text-sm text-zinc-400">Start →</p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
