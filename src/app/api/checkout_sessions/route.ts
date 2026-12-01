import { NextResponse } from "next/server";
import { headers } from "next/headers";

import { stripe } from "@/lib/stripe";
import { getSession } from "@/lib/core/server";

export async function POST() {
  try {
    const userSession = await getSession();
    const headersList = await headers();
    const origin = headersList.get("origin");

    // Create Checkout Sessions from body params.
    const session = await stripe.checkout.sessions.create({
      line_items: [
        {
          // Provide the exact Price ID (for example, price_1234) of the product you want to sell
          price: "price_1Ugq9KHRE791l9ddSESELuGA",
          quantity: 1,
        },
      ],
      mode: "payment",
      ...(userSession?.user?.email
        ? { customer_email: userSession.user.email }
        : {}),
        metadata: {
          userId: userSession?.user?.id,
        },
      success_url: `${origin}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/payment?canceled=true`,

      integration_identifier: "hire_loop_web_001",
    });
    return NextResponse.redirect(session.url as string, 303);
  } catch (err) {
    const error = err instanceof Error ? err : new Error(String(err));
    return NextResponse.json(
      { error: error.message },
      { status: 500 },
    );
  }
}
