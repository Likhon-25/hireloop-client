import { redirect } from "next/navigation";
import { connection } from "next/server";
import { stripe } from "@/lib/stripe";
import { checkoutVerify } from "@/lib/stripe/checkout-verify";

export const instant = false;

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id: string }>;
}) {
  await connection();
  const { session_id } = await searchParams;

  if (!session_id)
    throw new Error("Please provide a valid session_id (`cs_test_...`)");

  const { 
    status, 
    payment_status,
    customer_email,
    metadata, 
    payment_intent, 
   } = await stripe.checkout.sessions.retrieve(
    session_id,
    {
      expand: ["line_items", "payment_intent"],
    },
  );

  if (status === "open") {
    return redirect("/");
  }

  if (status === "complete" && payment_status === "paid") {
    console.log({status, payment_status, customer_email, metadata, payment_intent});

    const result = await checkoutVerify({ sessionId: session_id });
    console.log(result);
    return (
      <section id="success">
        <p>
          We appreciate your business! A confirmation email will be sent to{" "}
          {/* {customerEmail} */}. If you have any questions, please email{" "}
          <a href="mailto:orders@example.com">orders@example.com</a>.
        </p>
      </section>
    );
  }
}
