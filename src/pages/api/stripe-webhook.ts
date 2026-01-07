import type { NextApiRequest, NextApiResponse } from "next";
import { stripe } from "@/lib/stripe";
import Stripe from "stripe";
import { db } from "@/lib/firebase";
import { doc, setDoc } from "firebase/firestore";

export const config = {
  api: { bodyParser: false },
};

async function buffer(readable: any) {
  const chunks: any[] = [];
  for await (const chunk of readable) chunks.push(typeof chunk === "string" ? Buffer.from(chunk) : chunk);
  return Buffer.concat(chunks);
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).send("Method Not Allowed");

  const sig = req.headers["stripe-signature"];
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!sig || !webhookSecret) return res.status(400).send("Missing stripe-signature or webhook secret");

  let event: Stripe.Event;

  try {
    const buf = await buffer(req);
    event = stripe.webhooks.constructEvent(buf, sig as string, webhookSecret);
  } catch (err: any) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const uid = session.metadata?.uid;

    const subscriptionId =
      typeof session.subscription === "string"
        ? session.subscription
        : session.subscription?.id || null;

    if (uid && subscriptionId) {
      try {
        await setDoc(
          doc(db, "users", uid),
          {
            isPro: true,
            stripe: {
              customerId: session.customer ?? null,
              subscriptionId,
            },
            subscriptionUpdatedAt: new Date().toISOString(),
          },
          { merge: true }
        );
      } catch (err) {
        console.error("Failed to update user after checkout", err);
      }
    }

    console.log("✅ checkout.session.completed", {
      id: session.id,
      customer: session.customer,
      subscription: session.subscription,
      uid,
    });
  }

  res.json({ received: true });
}
