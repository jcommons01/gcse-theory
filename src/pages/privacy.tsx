import Head from "next/head";
import Link from "next/link";
import TopBar from "@/components/TopBar";

export default function Privacy() {
  return (
    <>
      <Head>
        <title>Privacy Policy - GCSE Theory</title>
        <meta
          name="description"
          content="Privacy Policy for GCSE Theory, explaining how we collect, use, and protect your data."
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
            Privacy Policy
          </h1>

          <p className="mt-6 text-white/80">
            GCSE Theory is a simple revision site designed for GCSE students
            and their families. This page explains, in plain English, what
            information we collect, why we collect it, and how you can control
            it.
          </p>

          {/* Sections */}
          <div className="mt-10 space-y-8">
            {/* What we collect */}
            <section className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h2 className="text-xl font-semibold">1. What information we collect</h2>
              <p className="mt-3 text-sm text-white/80">
                When you use GCSE Theory, we collect only the information we
                need to run your account and improve the site:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-white/80">
                <li>
                  <span className="font-medium">Email address</span> - used to create
                  and sign in to your account.
                </li>
                <li>
                  <span className="font-medium">Name (if you choose to add one)</span> -
                  helps us personalise your experience.
                </li>
                <li>
                  <span className="font-medium">Usage data</span> - things like which
                  quizzes you take, your scores, and how often you use the
                  site. This helps us see what is working and where to improve.
                </li>
              </ul>
              <p className="mt-3 text-sm text-white/70">
                We do <span className="font-semibold">not</span> ask for your home
                address or payment details.
              </p>
            </section>

            {/* Why we collect it */}
            <section className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h2 className="text-xl font-semibold">2. Why we collect this information</h2>
              <p className="mt-3 text-sm text-white/80">
                We use your information for three main reasons:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-white/80">
                <li>
                  <span className="font-medium">To create and manage your account</span>
                  - so you can sign in securely and keep your progress.
                </li>
                <li>
                  <span className="font-medium">To show your quiz progress</span> - so
                  you can see what you have done and what to practise next.
                </li>
                <li>
                  <span className="font-medium">To keep GCSE Theory safe and reliable</span>
                  - for example, by spotting suspicious logins or fixing
                  technical issues.
                </li>
              </ul>
            </section>

            {/* How data is stored */}
            <section className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h2 className="text-xl font-semibold">3. How your data is stored</h2>
              <p className="mt-3 text-sm text-white/80">
                GCSE Theory uses <span className="font-medium">Firebase Authentication</span>
                , a service provided by Google, to handle sign-ups and logins.
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-white/80">
                <li>
                  Your email and password are stored securely by Firebase, not
                  directly on our own servers.
                </li>
                <li>
                  Passwords are encrypted and are never visible to us in plain
                  text.
                </li>
                <li>
                  Usage data (such as quiz attempts and scores) may be stored
                  in Firebase or other secure databases we use to power the
                  site.
                </li>
              </ul>
              <p className="mt-3 text-sm text-white/70">
                We aim to keep your data for only as long as it is needed to
                provide the service. If you delete your account, we will remove
                or anonymise your personal data where reasonably possible.
              </p>
            </section>

            {/* Cookies */}
            <section className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h2 className="text-xl font-semibold">4. Cookies, in simple terms</h2>
              <p className="mt-3 text-sm text-white/80">
                A cookie is a small text file stored on your device by your
                web browser. Almost all websites use cookies.
              </p>
              <p className="mt-3 text-sm text-white/80">
                GCSE Theory uses cookies and similar technologies to:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-white/80">
                <li>Remember that you are logged in.</li>
                <li>Keep your session secure while you move between pages.</li>
                <li>
                  Understand, in a general way, which parts of the site are
                  used the most.
                </li>
              </ul>
              <p className="mt-3 text-sm text-white/70">
                You can usually control cookies in your browser settings
                (including blocking them or deleting them). If you block all
                cookies, some parts of GCSE Theory may not work properly, such
                as staying signed in.
              </p>
            </section>

            {/* Your rights */}
            <section className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h2 className="text-xl font-semibold">5. Your rights</h2>
              <p className="mt-3 text-sm text-white/80">
                Because GCSE Theory is used in the UK, data protection laws
                such as the UK GDPR apply. In simple terms, this means you
                have rights over your personal information. These include:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-white/80">
                <li>
                  <span className="font-medium">Access</span> - you can ask what
                  personal data we hold about you.
                </li>
                <li>
                  <span className="font-medium">Correction</span> - you can ask us
                  to fix information that is wrong or out of date.
                </li>
                <li>
                  <span className="font-medium">Deletion</span> - you can ask us to
                  delete your account and, where possible, remove your personal
                  data.
                </li>
                <li>
                  <span className="font-medium">Restriction or objection</span> - in
                  some situations you can ask us to stop using your data in a
                  particular way.
                </li>
              </ul>
              <p className="mt-3 text-sm text-white/80">
                If you would like to use any of these rights, please contact us
                using the details below.
              </p>
            </section>

            {/* Contact */}
            <section className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h2 className="text-xl font-semibold">6. How to contact us</h2>
              <p className="mt-3 text-sm text-white/80">
                If you have any questions about this Privacy Policy or how we
                handle your data, please contact the GCSE Theory team at:
              </p>
              <p className="mt-3 text-sm text-white/90">
                <span className="font-medium">Email:</span> contact@plumbtheory.co.uk
              </p>
            </section>

            {/* Changes */}
            <section className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h2 className="text-xl font-semibold">7. Changes to this policy</h2>
              <p className="mt-3 text-sm text-white/80">
                We may update this Privacy Policy from time to time, for
                example if we add new features or if the law changes. When we
                make important changes, we will update the date at the top of
                this page and, where appropriate, let you know in the app.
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
