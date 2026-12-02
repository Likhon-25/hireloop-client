import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

import { OrderSummary } from "@/app/components/payment/OrderSummary";
import { PaymentForm } from "@/app/components/payment/PaymentForm";

export const metadata = {
  title: "Checkout — HireLoop",
};

export const instant = false;

type PaymentPageProps = {
  searchParams?: Promise<{ canceled?: string }>;
};

// Public checkout page. Stripe is not connected yet, so the form is a preview.
const PaymentPage = async ({ searchParams }: PaymentPageProps) => {
  return (
    <main className="flex-1 bg-[#08080a] pb-16">
      <div className="mx-auto w-full max-w-[1440px] px-4 pt-6 sm:px-8 sm:pt-8 lg:px-10 xl:px-20">
        <div className="mx-auto w-full max-w-[1152px]">
          <Link
            href="/browse-jobs"
            className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#a0a0ab] transition-colors hover:text-white"
          >
            <ArrowLeft className="size-4" />
            Back to jobs
          </Link>

          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-2xl leading-tight font-semibold text-[#ededef] sm:text-[32px]">
                Checkout
              </h1>
              <p className="mt-2 max-w-xl text-sm text-[#a0a0ab]">
                Complete your payment to keep applying to jobs without limits.
              </p>
            </div>

            <p className="inline-flex w-fit items-center gap-2 rounded-lg border border-[#22c55e]/25 bg-[#22c55e]/10 px-3 py-2 text-xs font-medium text-[#22c55e]">
              <ShieldCheck className="size-4" />
              Secure checkout
            </p>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-start lg:gap-8">
            <PaymentForm />
            <OrderSummary searchParams={searchParams} />
          </div>

          <footer className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/7 pt-6 text-xs text-[#6e6e78] sm:flex-row">
            <p>&copy; 2026 HireLoop. All rights reserved.</p>
            <p>Payments are processed securely by Stripe.</p>
          </footer>
        </div>
      </div>
    </main>
  );
};

export default PaymentPage;
