import type { NextApiRequest, NextApiResponse } from "next";
import { stripe } from "@/lib/stripe";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const { uid, email } = (req.body || {}) as { uid?: string; email?: string | null };

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const priceId = process.env.STRIPE_PRICE_ID;

  if (!priceId) return res.status(500).json({ error: "Missing STRIPE_PRICE_ID" });

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: `${siteUrl}/subscription/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/subscription/cancelled`,
      // Attach logged-in user details so we can link Stripe <-> Firebase user
      customer_email: email || undefined,
      metadata: uid ? { uid } : undefined,
    }); // :contentReference[oaicite:1]{index=1}

    return res.status(200).json({ url: session.url });
  } catch (err: any) {
    return res.status(500).json({ error: err?.message || "Stripe error" });
  }
}
