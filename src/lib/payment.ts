// Everything the checkout page shows about the plan lives here, so the page,
// the order summary and (later) the Stripe price all use the same numbers.

export const CHECKOUT_PLAN = {
  name: "HireLoop Pro",
  tagline: "Unlimited job applications",
  price: 19, // USD
  interval: "month",
  features: [
    "Unlimited job applications",
    "Priority application review",
    "Cancel anytime",
  ],
} as const;

// Shared by the form and the Pay button. The button sits in the order summary,
// outside the form, and uses this id to submit it (the HTML "form" attribute).
export const PAYMENT_FORM_ID = "checkout-payment-form";

// 19 -> "$19.00"
export const formatPrice = (amount: number) => `$${amount.toFixed(2)}`;
