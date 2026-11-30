import { Check, Lock } from "lucide-react";

import { CHECKOUT_PLAN, PAYMENT_FORM_ID, formatPrice } from "@/lib/payment";

// Right card: what the user is paying for, the total, and the Pay button.
export default async function OrderSummary({
  searchParams,
}: {
  searchParams: Promise<{ plan?: string }>;
}) {
  const { canceled } = await searchParams;

  if (canceled) {
    console.log(
      "Order canceled -- continue to shop around and check out when you're ready.",
    );
  }

  const price = formatPrice(CHECKOUT_PLAN.price);

  return (
    <aside className="lg:sticky lg:top-28">
      <section className="rounded-2xl border border-white/7 bg-[#141418] p-6 sm:p-8">
        <h2 className="text-lg font-semibold text-[#ededef] sm:text-xl">
          Order summary
        </h2>

        <div className="mt-5 flex items-start justify-between gap-4 border-b border-white/7 pb-5">
          <div className="flex min-w-0 items-start gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#5c53fe]/15 text-base font-semibold text-[#9b95ff] ring-1 ring-[#5c53fe]/25 ring-inset">
              P
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-[#ededef]">
                {CHECKOUT_PLAN.name}
              </p>
              <p className="mt-0.5 text-xs text-[#a0a0ab]">
                {CHECKOUT_PLAN.tagline}
              </p>
            </div>
          </div>

          <p className="shrink-0 text-sm font-semibold text-[#ededef]">
            {price}
            <span className="text-xs font-normal text-[#a0a0ab]">
              /{CHECKOUT_PLAN.interval}
            </span>
          </p>
        </div>

        <ul className="mt-5 space-y-2.5">
          {CHECKOUT_PLAN.features.map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-2 text-[13px] text-[#a0a0ab]"
            >
              <Check className="mt-px size-4 shrink-0 text-[#22c55e]" />
              {feature}
            </li>
          ))}
        </ul>

        <dl className="mt-6 space-y-2.5 border-t border-white/7 pt-5 text-sm">
          <div className="flex items-center justify-between gap-4">
            <dt className="text-[#a0a0ab]">Subtotal</dt>
            <dd className="text-[#ededef]">{price}</dd>
          </div>
          <div className="flex items-center justify-between gap-4">
            <dt className="text-[#a0a0ab]">Tax</dt>
            <dd className="text-[#ededef]">$0.00</dd>
          </div>
          <div className="flex items-center justify-between gap-4 border-t border-white/7 pt-3">
            <dt className="text-base font-semibold text-[#ededef]">
              Total due today
            </dt>
            <dd className="text-base font-semibold text-[#ededef]">
              {price} USD
            </dd>
          </div>
        </dl>

        {/* Submits the form in the left card, using the shared form id. */}

        <form action="/api/checkout_sessions" method="POST">
          <section>
            <button
              type="submit"
              role="link"
              form={PAYMENT_FORM_ID}
              className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#5c53fe] px-4 text-sm font-semibold text-white shadow-[inset_0_3px_10px_rgba(255,255,255,0.2)] transition-colors hover:bg-[#6d65ff] focus-visible:ring-2 focus-visible:ring-[#5c53fe]/60 focus-visible:outline-none"
            >
              <Lock className="size-4" />
              Pay {price}
            </button>
          </section>
        </form>
        <p className="mt-3 text-center text-xs text-[#6e6e78]">
          Secured by Stripe &middot; Cancel anytime
        </p>
      </section>
    </aside>
  );
}
