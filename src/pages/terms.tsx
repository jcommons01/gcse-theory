import Head from "next/head";
import Link from "next/link";
import TopBar from "@/components/TopBar";

export default function Terms() {
  return (
    <>
      <Head>
        <title>Terms and Conditions - GCSE Theory</title>
        <meta
          name="description"
          content="Terms and Conditions for using the GCSE Theory revision site."
        />
      </Head>

      <main className="min-h-screen text-white">
        {/* Background to match home page */}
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
            Terms and Conditions
          </h1>

          <p className="mt-6 text-white/80">
            These Terms and Conditions explain how you can use GCSE Theory.
            Please read them in a calm moment. They are written in plain
            English and are designed for GCSE students and their families.
          </p>

          {/* Sections */}
          <div className="mt-10 space-y-8">
            {/* What the site is for */}
            <section className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h2 className="text-xl font-semibold">1. What GCSE Theory is for</h2>
              <p className="mt-3 text-sm text-white/80">
                GCSE Theory is an online revision tool. It is here to help you:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-white/80">
                <li>Revise key topics for your GCSE subjects.</li>
                <li>Check your understanding with short quizzes.</li>
                <li>Learn from mistakes in a low-pressure way.</li>
              </ul>
              <p className="mt-3 text-sm text-white/80">
                We do our best to keep the content accurate and helpful, but
                GCSE Theory does not replace your school lessons, teachers, or
                official exam materials.
              </p>
            </section>

            {/* No exam guarantees */}
            <section className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h2 className="text-xl font-semibold">2. No exam guarantees</h2>
              <p className="mt-3 text-sm text-white/80">
                The quizzes and content on GCSE Theory are designed to support
                your learning. They are not past papers, and they do not
                guarantee any particular exam grade.
              </p>
              <p className="mt-3 text-sm text-white/80">
                Your results in real exams will depend on many things,
                including your own revision, teaching at school, and the exam
                board&apos;s papers. GCSE Theory is one tool to help you practise,
                not a promise of any outcome.
              </p>
            </section>

            {/* Account use rules */}
            <section className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h2 className="text-xl font-semibold">3. Using your account fairly</h2>
              <p className="mt-3 text-sm text-white/80">
                To keep GCSE Theory safe and useful for everyone, you agree to
                use your account in a fair and sensible way. This means you
                must not:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-white/80">
                <li>Share your login details with people you do not trust.</li>
                <li>Try to break, overload, or attack the website.</li>
                <li>
                  Use GCSE Theory as part of any cheating in real exams or
                  school assessments.
                </li>
                <li>
                  Use bots, scripts, or scraping tools to copy large amounts
                  of content or data from the site.
                </li>
                <li>
                  Post or send anything through the site that is abusive,
                  threatening, or illegal.
                </li>
              </ul>
              <p className="mt-3 text-sm text-white/80">
                In short: use GCSE Theory to learn, not to cause harm or to
                gain an unfair advantage.
              </p>
            </section>

            {/* Account suspension */}
            <section className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h2 className="text-xl font-semibold">4. Account suspension</h2>
              <p className="mt-3 text-sm text-white/80">
                If we reasonably believe that an account is being misused or
                breaking these rules, we may:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-white/80">
                <li>Limit certain features for that account.</li>
                <li>Temporarily suspend access while we investigate.</li>
                <li>
                  In serious or repeated cases, close the account completely.
                </li>
              </ul>
              <p className="mt-3 text-sm text-white/80">
                We aim to act fairly and proportionately. Our goal is to keep
                GCSE Theory a positive, safe place to revise, not to punish
                honest mistakes.
              </p>
            </section>

            {/* Limitation of liability */}
            <section className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h2 className="text-xl font-semibold">5. Our responsibility to you</h2>
              <p className="mt-3 text-sm text-white/80">
                We work hard to keep GCSE Theory running smoothly and to make
                the content as accurate as we can. However, sometimes things
                can go wrong: websites can go down, bugs can appear, and
                mistakes can slip into questions.
              </p>
              <p className="mt-3 text-sm text-white/80">
                As far as the law in the UK allows, GCSE Theory is provided on
                an "as is" basis. This means we cannot promise that the site
                will always be available, error-free, or that using it will
                definitely improve your grades.
              </p>
              <p className="mt-3 text-sm text-white/80">
                We do not accept responsibility for losses that are outside our
                reasonable control, or for things like loss of exam marks,
                school grades, or opportunities that might be linked to exam
                results.
              </p>
              <p className="mt-3 text-sm text-white/80">
                Nothing in these Terms is intended to limit any rights you have
                under UK consumer law.
              </p>
            </section>

            {/* Changes to the terms */}
            <section className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h2 className="text-xl font-semibold">6. Changes to these Terms</h2>
              <p className="mt-3 text-sm text-white/80">
                We may update these Terms from time to time, for example if we
                add new features or if the law changes. When we make important
                changes, we will update the date at the bottom of this page and
                may also show a short notice in the app.
              </p>
            </section>

            {/* Contact */}
            <section className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h2 className="text-xl font-semibold">7. Questions or concerns</h2>
              <p className="mt-3 text-sm text-white/80">
                If you are unsure about anything in these Terms, or you think
                something is not fair or not clear, please talk to a parent,
                carer, or teacher, and feel free to contact us:
              </p>
              <p className="mt-3 text-sm text-white/90">
                <span className="font-medium">Email:</span> contact@plumbtheory.co.uk
              </p>
            </section>
          </div>

          <p className="mt-10 text-xs text-white/50">
            Last updated: 7 January 2026
          </p>
        </div>
      </main>
    </>
  );
}
