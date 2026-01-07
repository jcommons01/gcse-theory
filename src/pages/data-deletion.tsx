import Head from "next/head";
import Link from "next/link";
import TopBar from "@/components/TopBar";

export default function DataDeletion() {
  return (
    <>
      <Head>
        <title>Data Deletion - GCSE Theory</title>
        <meta
          name="description"
          content="How to delete your GCSE Theory account and personal data."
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
            Data Deletion
          </h1>

          <p className="mt-6 text-white/80">
            This page explains how you can delete your GCSE Theory account and
            what happens to your data when you do. The aim is to keep things
            simple and transparent.
          </p>

          <div className="mt-10 space-y-8">
            {/* What gets deleted */}
            <section className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h2 className="text-xl font-semibold">1. What data is deleted?</h2>
              <p className="mt-3 text-sm text-white/80">
                When you request deletion of your account, we aim to remove or
                anonymise the personal data we hold about you. This typically
                includes:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-white/80">
                <li>Your GCSE Theory account in Firebase Authentication.</li>
                <li>Your email address linked to that account.</li>
                <li>Your quiz attempts and progress data, where stored.</li>
              </ul>
              <p className="mt-3 text-sm text-white/80">
                Some limited information may be kept for a short time in secure
                backups or logs, for security and legal reasons. Where that is
                the case, it is kept only for as long as necessary and then
                deleted or fully anonymised.
              </p>
            </section>

            {/* How to request deletion */}
            <section className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h2 className="text-xl font-semibold">2. How to request deletion</h2>
              <p className="mt-3 text-sm text-white/80">
                Right now, you can request deletion of your account by emailing
                us. In the future, we may also add an in-app delete button so
                you can manage this yourself from your account page.
              </p>
              <p className="mt-3 text-sm text-white/90">
                <span className="font-medium">Email:</span> contact@plumbtheory.co.uk
              </p>
              <p className="mt-3 text-sm text-white/80">
                Please contact us from the email address linked to your GCSE
                Theory account, and clearly state that you would like your
                account and data deleted. If you are under 18, you may wish to
                ask a parent, carer, or teacher to email us with you.
              </p>
            </section>

            {/* Firebase mention */}
            <section className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h2 className="text-xl font-semibold">3. Firebase Authentication</h2>
              <p className="mt-3 text-sm text-white/80">
                GCSE Theory uses <span className="font-medium">Firebase Authentication</span>,
                a service provided by Google, to handle sign-ups and logins.
                Your account and login details are stored there rather than on
                our own servers.
              </p>
              <p className="mt-3 text-sm text-white/80">
                When we process a deletion request, we will remove your
                account from Firebase Authentication as part of that process,
                so you can no longer sign in with that email.
              </p>
            </section>

            {/* Why this page exists */}
            <section className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h2 className="text-xl font-semibold">4. Why this matters</h2>
              <p className="mt-3 text-sm text-white/80">
                Being clear about data deletion is important for privacy laws
                in the UK and for app stores, but most importantly it is about
                trust. You should know what happens to your information and how
                to ask for it to be removed.
              </p>
              <p className="mt-3 text-sm text-white/80">
                If anything on this page is unclear, please feel free to
                contact us and ask for a simpler explanation.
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
