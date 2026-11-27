"use client";

import type { ReactNode } from "react";
import { CreditCard, Lock } from "lucide-react";
import { toast } from "sonner";

import { PAYMENT_FORM_ID } from "@/lib/payment";

// One labelled field, so every input in the form looks the same.
const Field = ({
  htmlFor,
  label,
  hint,
  children,
}: {
  htmlFor: string;
  label: string;
  hint?: string;
  children: ReactNode;
}) => (
  <div>
    <label
      htmlFor={htmlFor}
      className="mb-2 block text-sm font-medium text-[#ededef]"
    >
      {label}
    </label>
    {children}
    {hint ? <p className="mt-1.5 text-xs text-[#6e6e78]">{hint}</p> : null}
  </div>
);

const inputClasses =
  "h-11 w-full rounded-lg border border-white/10 bg-[#0f0f13] px-3.5 text-sm text-[#ededef] placeholder:text-[#6e6e78] outline-none transition-colors focus:border-[#5c53fe] focus:ring-2 focus:ring-[#5c53fe]/30";

const countryOptions = [
  "Bangladesh",
  "United States",
  "United Kingdom",
  "Canada",
  "India",
  "Australia",
  "Other",
];

// Left card: the payment information form from the checkout design.
export function PaymentForm() {
  // Stripe is not connected yet. For now the Pay button only shows a message,
  // so nobody is charged. This is where the Stripe redirect will go later.
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    toast.info("Stripe checkout is coming soon", {
      description: "The form works, but no card will be charged yet.",
    });
  };

  return (
    <section className="rounded-2xl border border-white/7 bg-[#141418] p-6 sm:p-8">
      <div className="flex items-center gap-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#1a1a1f]">
          <CreditCard className="size-4 text-[#9b95ff]" />
        </span>
        <h2 className="text-lg font-semibold text-[#ededef] sm:text-xl">
          Payment information
        </h2>
      </div>

      <p className="mt-3 text-sm text-[#a0a0ab]">
        All transactions are secure and encrypted.
      </p>

      <form
        id={PAYMENT_FORM_ID}
        onSubmit={handleSubmit}
        className="mt-6 space-y-5"
      >
        <Field
          htmlFor="checkout-email"
          label="Email address"
          hint="Your receipt will be sent to this email."
        >
          <input
            id="checkout-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            className={inputClasses}
          />
        </Field>

        <Field htmlFor="checkout-card-number" label="Card information">
          {/* The three card inputs share one border, like Stripe's checkout. */}
          <div className="overflow-hidden rounded-lg border border-white/10 bg-[#0f0f13] transition-colors focus-within:border-[#5c53fe] focus-within:ring-2 focus-within:ring-[#5c53fe]/30">
            <input
              id="checkout-card-number"
              name="cardNumber"
              required
              inputMode="numeric"
              autoComplete="cc-number"
              placeholder="1234 1234 1234 1234"
              className="h-11 w-full border-b border-white/10 bg-transparent px-3.5 text-sm text-[#ededef] outline-none placeholder:text-[#6e6e78]"
            />

            <div className="grid grid-cols-2 divide-x divide-white/10">
              <input
                id="checkout-card-expiry"
                name="cardExpiry"
                required
                inputMode="numeric"
                autoComplete="cc-exp"
                aria-label="Card expiry date"
                placeholder="MM / YY"
                className="h-11 w-full bg-transparent px-3.5 text-sm text-[#ededef] outline-none placeholder:text-[#6e6e78]"
              />
              <input
                id="checkout-card-cvc"
                name="cardCvc"
                required
                inputMode="numeric"
                autoComplete="cc-csc"
                aria-label="Card security code"
                placeholder="CVC"
                className="h-11 w-full bg-transparent px-3.5 text-sm text-[#ededef] outline-none placeholder:text-[#6e6e78]"
              />
            </div>
          </div>
        </Field>

        <Field htmlFor="checkout-card-name" label="Name on card">
          <input
            id="checkout-card-name"
            name="cardName"
            required
            autoComplete="cc-name"
            placeholder="Full name as shown on the card"
            className={inputClasses}
          />
        </Field>

        <Field htmlFor="checkout-country" label="Country or region">
          <select
            id="checkout-country"
            name="country"
            required
            defaultValue="Bangladesh"
            className={inputClasses}
          >
            {countryOptions.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
        </Field>

        <p className="flex items-start gap-2 rounded-lg border border-white/7 bg-[#0f0f13] p-3 text-xs leading-relaxed text-[#a0a0ab]">
          <Lock className="mt-0.5 size-3.5 shrink-0 text-[#22c55e]" />
          Card details are handled by Stripe. HireLoop never stores your card
          number.
        </p>
      </form>
    </section>
  );
}
