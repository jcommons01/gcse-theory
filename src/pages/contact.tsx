import Head from "next/head";
import Link from "next/link";
import { useState, FormEvent } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import TopBar from "@/components/TopBar";
import { db } from "@/lib/firebase";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();

    if (!message.trim()) {
      setError("Please add a short message.");
      return;
    }

    try {
      setStatus("sending");
      setError(null);

      await addDoc(collection(db, "supportMessages"), {
        name: name.trim() || null,
        email: email.trim() || null,
        message: message.trim(),
        createdAt: serverTimestamp(),
      });

      setStatus("sent");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setError(
        "Sorry, something went wrong. You can still email us at contact@plumbtheory.co.uk."
      );
    }
  }

  return (
    <>
      <Head>
        <title>Contact - GCSE Theory</title>
        <meta
          name="description"
          content="Get help and support for GCSE Theory."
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
            Contact & Support
          </h1>

          <p className="mt-6 text-white/80">
            If you ever get stuck, notice something that looks wrong, or just
            want to share feedback about GCSE Theory, we&apos;re here to listen.
            This page explains how to reach us in a calm, simple way.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {/* Support info card */}
            <section className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h2 className="text-xl font-semibold">How to get help</h2>
              <p className="mt-3 text-sm text-white/80">
                The easiest way to get support is by email. You can contact the
                GCSE Theory team at:
              </p>
              <p className="mt-4 text-sm font-medium text-cyan-200">
                contact@plumbtheory.co.uk
              </p>
              <p className="mt-3 text-sm text-white/80">
                We aim to reply as soon as we reasonably can. If you&apos;re under
                18, you may want to ask a parent, carer, or teacher to contact
                us with you.
              </p>
            </section>

            {/* Contact form - stores messages in Firestore */}
            <section className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h2 className="text-xl font-semibold">Send us a message</h2>
              <p className="mt-3 text-sm text-white/80">
                Use this form to send a quick message to the GCSE Theory team.
              </p>

              <form className="mt-4 space-y-3" onSubmit={handleSubmit}>
                <div>
                  <label className="mb-1 block text-xs font-medium text-white/70">
                    Your name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Optional"
                    className="w-full rounded-2xl border border-white/15 bg-black/30 px-3 py-2 text-sm text-white placeholder:text-white/35 outline-none focus:border-cyan-300/60"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-white/70">
                    Your email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-2xl border border-white/15 bg-black/30 px-3 py-2 text-sm text-white placeholder:text-white/35 outline-none focus:border-cyan-300/60"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-white/70">
                    Your message
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us what you need help with..."
                    className="w-full resize-none rounded-2xl border border-white/15 bg-black/30 px-3 py-2 text-sm text-white placeholder:text-white/35 outline-none focus:border-cyan-300/60"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="mt-1 w-full rounded-2xl bg-gradient-to-r from-cyan-500/90 to-blue-500/90 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/10 transition hover:from-cyan-500 hover:to-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === "sending"
                    ? "Sending..."
                    : status === "sent"
                    ? "Message sent"
                    : "Send message"}
                </button>

                {error && (
                  <p className="text-[0.7rem] text-rose-300/80">{error}</p>
                )}
                {status === "sent" && !error && (
                  <p className="text-[0.7rem] text-emerald-300/80">
                    Thank you – your message has been sent. We&apos;ll read it as
                    soon as we can.
                  </p>
                )}

                <p className="text-[0.7rem] text-white/50">
                  If you prefer, you can also email us directly at
                  {" "}
                  <span className="font-medium">contact@plumbtheory.co.uk</span>.
                </p>
              </form>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
