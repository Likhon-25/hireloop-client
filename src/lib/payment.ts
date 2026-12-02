// Everything the checkout page shows about the plan lives here, so the page,
// the order summary and (later) the Stripe price all use the same numbers.

export const CHECKOUT_PLAN = {
  name: "HireLoop Pro",
  tagline: "Unlimited job applications",
  price: 19, // USD
  interval: "month",
  priceId: "price_1Ugq9KHRE791l9ddSESELuGA",
  features: [
    "Unlimited job applications",
    "Priority application review",
    "Cancel anytime",
  ],
} as const;

export const RECRUITER_PLAN = {
  name: "HireLoop Recruiter Pro",
  tagline: "Unlimited job postings",
  price: 79, // USD
  interval: "month",
  priceId: "price_1UiGuGHRE791l9ddb7gbEPvO",
  features: [
    "Unlimited job postings",
    "Priority candidate reach",
    "Cancel anytime",
  ],
} as const;

export const getCheckoutPlan = (role?: string | null) =>
  role === "recruiter" ? RECRUITER_PLAN : CHECKOUT_PLAN;

// Shared by the form and the Pay button. The button sits in the order summary,
// outside the form, and uses this id to submit it (the HTML "form" attribute).
export const PAYMENT_FORM_ID = "checkout-payment-form";

// 19 -> "$19.00"
export const formatPrice = (amount: number) => `$${amount.toFixed(2)}`;
