"use client";

import { useRef, useState } from "react";
import { Lock } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { useSession } from "@/lib/auth-client";
import { getUserPremiumById } from "@/lib/api/user";

export function PayButton({ price }: { price: string }) {
  const { data: session } = useSession();
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [checking, setChecking] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!session?.user) {
      router.push("/sign-in?redirectTo=/payment");
      return;
    }

    setChecking(true);
    try {
      const premiumResult = await getUserPremiumById(session.user.id);
      console.log(premiumResult, "Premium Result ");

      if (premiumResult?.premium) {
        toast.info("You are already a premium member!");
        return;
      }

      formRef.current?.submit();
    } catch (error) {
      console.error("Failed to verify premium status:", error);
      toast.error("Could not verify your subscription status. Please try again.");
    } finally {
      setChecking(false);
    }
  };

  return (
    <form
      ref={formRef}
      action="/api/checkout_sessions"
      method="POST"
      onSubmit={handleSubmit}
    >
      <button
        type="submit"
        disabled={checking}
        className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#5c53fe] px-4 text-sm font-semibold text-white shadow-[inset_0_3px_10px_rgba(255,255,255,0.2)] transition-colors hover:bg-[#6d65ff] focus-visible:ring-2 focus-visible:ring-[#5c53fe]/60 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60"
      >
        <Lock className="size-4" />
        {checking ? "Checking..." : `Pay ${price}`}
      </button>
    </form>
  );
}
