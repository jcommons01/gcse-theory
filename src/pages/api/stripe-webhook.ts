import type { NextApiRequest, NextApiResponse } from "next";
import Stripe from "stripe";
import { stripe } from "@/lib/stripe";
import { db } from "@/lib/firebase";
import {
  collection,
  doc,
  getDocs,
  query,
  setDoc,
  where,
} from "firebase/firestore";

export const config = {
  api: { bodyParser: false },
};

async function buffer(readable: any) {
  const chunks: any[] = [];
  for await (const chunk of readable) {
    chunks.push(typeof chunk === "string" ? Buffer.from(chunk) : chunk);
  }
  return Buffer.concat(chunks);
}

async function findUidByCustomerId(customerId: string): Promise<string | null> {
  const q = query(
    collection(db, "users"),
    where("stripe.customerId", "==", customerId)
  );

  const snap = await getDocs(q);
  if (snap.empty) return null;

  return snap.docs[0].id;
}

function computeIsProFromSubscription(sub: Stripe.Subscription): boolean {
  return sub.status === "active" || sub.status === "trialing";
}

// Safely read current period end across Stripe type/version differences.
// Returns unix seconds or null.
function getCurrentPeriodEnd(sub: Stripe.Subscription): number | null {
  const anySub = sub as unknown as { current_period_end?: number };
  return typeof anySub.current_period_end === "number" ? anySub.current_period_end : null;
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).send("Method Not Allowed");

  const sig = req.headers["stripe-signature"];
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!sig || !webhookSecret) {
    return res.status(400).send("Missing stripe-signature or webhook secret");
  }

  let event: Stripe.Event;

  try {
    const buf = await buffer(req);
    event = stripe.webhooks.constructEvent(buf, sig as string, webhookSecret);
  } catch (err: any) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  try {
    // 1) Checkout completed
    if (event.type === "checkout.session.completed") {
      const session = event.data.object as Stripe.Checkout.Session;
      const uid = session.metadata?.uid;

      const email =
        session.customer_details?.email ||
        (typeof session.customer_email === "string" ? session.customer_email : null);

      const subscriptionId =
        typeof session.subscription === "string"
          ? session.subscription
          : session.subscription?.id || null;

      if (uid && subscriptionId) {
        await setDoc(
          doc(db, "users", uid),
          {
            isPro: true,
            email: email ?? null,
            stripe: {
              customerId: session.customer ?? null,
              subscriptionId,
            },
            subscriptionUpdatedAt: new Date().toISOString(),
          },
          { merge: true }
        );
      }

      console.log("✅ checkout.session.completed", {
        id: session.id,
        customer: session.customer,
        subscription: session.subscription,
        uid,
      });
    }

    // 2) Subscription updated (cancel at period end, renewals, etc.)
    if (event.type === "customer.subscription.updated") {
      const sub = event.data.object as Stripe.Subscription;

      const customerId =
        typeof sub.customer === "string" ? sub.customer : sub.customer.id;

      const uid = await findUidByCustomerId(customerId);

      if (uid) {
        const isPro = computeIsProFromSubscription(sub);
        const currentPeriodEnd = getCurrentPeriodEnd(sub);

        await setDoc(
          doc(db, "users", uid),
          {
            isPro,
            stripe: {
              customerId,
              subscriptionId: sub.id,
              status: sub.status,
              cancelAtPeriodEnd: sub.cancel_at_period_end,
              currentPeriodEnd, // may be null if unavailable
            },
            subscriptionUpdatedAt: new Date().toISOString(),
          },
          { merge: true }
        );
      }

      console.log("✅ customer.subscription.updated", {
        subId: sub.id,
        customerId,
        status: sub.status,
        cancelAtPeriodEnd: sub.cancel_at_period_end,
        currentPeriodEnd: getCurrentPeriodEnd(sub),
      });
    }

    // 3) Subscription deleted (ended) -> Pro off
    if (event.type === "customer.subscription.deleted") {
      const sub = event.data.object as Stripe.Subscription;

      const customerId =
        typeof sub.customer === "string" ? sub.customer : sub.customer.id;

      const uid = await findUidByCustomerId(customerId);

      if (uid) {
        await setDoc(
          doc(db, "users", uid),
          {
            isPro: false,
            stripe: {
              customerId,
              subscriptionId: sub.id,
              status: sub.status,
              cancelAtPeriodEnd: sub.cancel_at_period_end,
              currentPeriodEnd: getCurrentPeriodEnd(sub),
            },
            subscriptionUpdatedAt: new Date().toISOString(),
          },
          { merge: true }
        );
      }

      console.log("✅ customer.subscription.deleted", {
        subId: sub.id,
        customerId,
        status: sub.status,
      });
    }
  } catch (err) {
    console.error("Webhook handling error:", err);
    return res.status(500).json({ received: false });
  }

  return res.status(200).json({ received: true });
}
