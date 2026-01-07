import Head from "next/head";
import Link from "next/link";
import TopBar from "@/components/TopBar";

export default function Cookies() {
  return (
    <>
      <Head>
        <title>Cookie Policy - GCSE Theory</title>
        <meta
          name="description"
          content="Simple Cookie Policy explaining how GCSE Theory uses cookies."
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
            Cookie Policy
          </h1>

          <p className="mt-6 text-white/80">
            This Cookie Policy explains, in simple terms, how GCSE Theory uses
            cookies. It is kept short on purpose so it is easy to read.
          </p>

          {/* Sections */}
          <div className="mt-10 space-y-8">
            {/* What cookies are */}
            <section className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h2 className="text-xl font-semibold">1. What are cookies?</h2>
              <p className="mt-3 text-sm text-white/80">
                Cookies are small text files that websites save on your phone,
                tablet or computer. They help the site remember things like who
                you are, what you were doing, and your basic settings.
              </p>
              <p className="mt-3 text-sm text-white/80">
                Almost every website uses cookies. They cannot run programs or
                access files on your device by themselves.
              </p>
            </section>

            {/* Which cookies we use */}
            <section className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h2 className="text-xl font-semibold">2. Which cookies does GCSE Theory use?</h2>
              <p className="mt-3 text-sm text-white/80">
                GCSE Theory mainly uses cookies and similar technologies to
                keep the site working properly. For example:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-white/80">
                <li>
                  <span className="font-medium">Authentication cookies</span> 
                  help keep you logged in while you move between pages. These
                  are linked to Firebase Authentication.
                </li>
                <li>
                  <span className="font-medium">Preference cookies</span> 
                  may remember simple things such as the subject you last
                  viewed or other basic settings.
                </li>
              </ul>
            </section>

            {/* No advertising cookies */}
            <section className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h2 className="text-xl font-semibold">3. No advertising cookies</h2>
              <p className="mt-3 text-sm text-white/80">
                GCSE Theory does not use advertising cookies or third-party ad
                trackers. We do not use cookies to build marketing profiles or
                show targeted adverts.
              </p>
            </section>

            {/* How to control cookies */}
            <section className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h2 className="text-xl font-semibold">4. How you can control cookies</h2>
              <p className="mt-3 text-sm text-white/80">
                You can control cookies using the settings in your web
                browser. Most browsers let you:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-white/80">
                <li>See which cookies are already stored.</li>
                <li>Delete cookies that you do not want.</li>
                <li>Block some or all new cookies.</li>
              </ul>
              <p className="mt-3 text-sm text-white/80">
                If you block all cookies, GCSE Theory may not work properly.
                For example, you might not be able to stay signed in or save
                your progress.
              </p>
            </section>

            {/* Questions */}
            <section className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h2 className="text-xl font-semibold">5. Questions</h2>
              <p className="mt-3 text-sm text-white/80">
                If you have any questions about how GCSE Theory uses cookies,
                please contact us and we will be happy to explain in more
                detail.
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
