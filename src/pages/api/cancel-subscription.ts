import type { NextApiRequest, NextApiResponse } from "next";
import { stripe } from "@/lib/stripe";
import { db } from "@/lib/firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const { uid } = (req.body || {}) as { uid?: string };

  if (!uid) return res.status(400).json({ error: "Missing uid" });

  try {
    const ref = doc(db, "users", uid);
    const snap = await getDoc(ref);
    const data = snap.data() as { stripe?: { subscriptionId?: string | null } } | undefined;
    const subscriptionId = data?.stripe?.subscriptionId;

    if (!subscriptionId) {
      return res.status(400).json({ error: "No active subscription found" });
    }

    // Cancel at period end so the user keeps access until then
    await stripe.subscriptions.update(subscriptionId, {
      cancel_at_period_end: true,
    });

    // We let the Stripe webhook update isPro and related fields based on
    // subscription status, so the user keeps access until the end of the
    // current billing period.

    return res.status(200).json({ ok: true });
  } catch (err: any) {
    console.error("Error cancelling subscription", err);
    return res.status(500).json({ error: "Internal error" });
  }
}
