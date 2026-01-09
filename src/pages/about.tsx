import Head from "next/head";
import Link from "next/link";
import TopBar from "@/components/TopBar";

export default function About() {
  return (
    <>
      <Head>
        <title>About - GCSE Theory</title>
        <meta
          name="description"
          content="Learn what GCSE Theory is and why it was created."
        />
      </Head>

      <main className="min-h-screen text-white">
        {/* Background to match main site */}
        <div className="fixed inset-0 -z-10 bg-[#050A18]" />
        <div className="fixed inset-0 -z-10 bg-gradient-to-b from-[#0B1B4A] via-[#050A18] to-black opacity-90" />

        <TopBar />

        <div className="mx-auto max-w-3xl px-4 py-10 lg:max-w-4xl">
          <Link
            href="/"
            className="text-sm text-white/70 hover:text-white"
          >
            Back
          </Link>

          <h1 className="mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">
            What is GCSE Theory?
          </h1>

          <p className="mt-6 text-white/80">
            GCSE Theory exists to make revision feel calmer and more
            manageable. Instead of long, stressful question sets, it offers
            short quizzes with instant feedback so you can see what&apos;s going
            well and what needs more practice.
          </p>

          <div className="mt-10 space-y-6">
            <section className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h2 className="text-lg font-semibold">A simple goal</h2>
              <p className="mt-3 text-sm text-white/80">
                The aim of GCSE Theory is straightforward: give you a quiet
                place to revise where the questions are clear, the design is
                calm, and you always know what to do next. No flashing timers,
                no pressure, just steady practice.
              </p>
            </section>

            <section className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h2 className="text-lg font-semibold">Who it&apos;s for</h2>
              <p className="mt-3 text-sm text-white/80">
                GCSE Theory is built for:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-white/80">
                <li>
                  Students who want a calm place to check their understanding
                  without feeling judged.
                </li>
                <li>
                  Parents and carers who want to support revision without
                  needing to be subject experts.
                </li>
                <li>
                  Independent learners who prefer short, focused practice over
                  long, complicated resources.
                </li>
              </ul>
            </section>

            <section className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h2 className="text-lg font-semibold">How it helps</h2>
              <p className="mt-3 text-sm text-white/80">
                Each quiz is designed to be small enough to finish in one go
                and clear enough that you know why an answer is right or
                wrong. The focus is on building confidence step by step, not
                on catching you out.
              </p>
              <p className="mt-3 text-sm text-white/80">
                There is no marketing spin here: GCSE Theory is simply a tool
                to help you practise regularly, notice patterns in your
                mistakes, and feel a little more prepared for your GCSEs.
              </p>
            </section>

            <section className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h2 className="text-lg font-semibold">Tracking your progress</h2>
              <p className="mt-3 text-sm text-white/80">
                When you&apos;re signed in, every quiz you finish quietly updates your
                progress. GCSE Theory keeps a running picture of how many
                questions you&apos;ve answered and how often you&apos;re getting them right
                in each subtopic.
              </p>
              <p className="mt-3 text-sm text-white/80">
                You can see this on the <Link href="/progress" className="font-semibold underline underline-offset-2">Progress</Link> page, where
                you&apos;ll find:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-white/80">
                <li>Overall accuracy for Maths, English and Science.</li>
                <li>
                  A list of subtopics that currently need the most work, with quick
                  links to jump straight back into those quizzes.
                </li>
                <li>
                  Simple labels like &quot;Needs work&quot; or &quot;Getting there&quot; so you
                  instantly know where to focus next.
                </li>
              </ul>
              <p className="mt-3 text-sm text-white/80">
                The idea isn&apos;t to chase perfect scores, but to give you a calm,
                honest view of your strengths and gaps so your next revision
                session is always clear.
              </p>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
