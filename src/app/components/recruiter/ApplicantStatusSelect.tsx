"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpDown, ChevronDown } from "lucide-react";
import { toast } from "sonner";

import { updateApplicationStatus } from "@/lib/actions/application";
import { normalizeStatus, statusStyle } from "@/lib/application";
import { cn } from "@/lib/utils";
import {
  APPLICATION_STATUSES,
  type ApplicationListItem,
} from "@/types/application";

// The coloured dropdown with a sort icon in the Status column.
// Updates MongoDB via PATCH /applications/:id so both recruiter and seeker
// see the latest status.
export function ApplicantStatusSelect({
  application,
}: {
  application: ApplicationListItem;
}) {
  const router = useRouter();
  const [status, setStatus] = useState(normalizeStatus(application.status));
  const [saving, setSaving] = useState(false);
  const style = statusStyle(status);

  const handleChange = async (event: React.ChangeEvent<HTMLSelectElement>) => {
    const previous = status;
    const next = normalizeStatus(event.target.value);

    if (!application._id) {
      toast.error("Missing application ID");
      return;
    }

    setStatus(next);
    setSaving(true);

    try {
      await updateApplicationStatus(application._id, next);
      toast.success(`Status updated to ${next}`);
      router.refresh();
    } catch {
      setStatus(previous);
      toast.error("Could not update application status");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="relative inline-flex items-center">
      <ArrowUpDown className="pointer-events-none absolute left-2.5 size-3.5 text-current opacity-80" />
      <select
        value={status}
        disabled={saving}
        onChange={handleChange}
        aria-label={`Application status for ${
          application.name || application.email
        }`}
        className={cn(
          "h-8 cursor-pointer appearance-none rounded-md border pr-7 pl-8 text-xs font-medium outline-none focus-visible:ring-2 focus-visible:ring-white/30 disabled:cursor-not-allowed disabled:opacity-60",
          style.className,
        )}
      >
        {APPLICATION_STATUSES.map((option) => (
          <option
            key={option}
            value={option}
            className="bg-[#141418] text-[#ededef]"
          >
            {option}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-2 size-3.5 text-current opacity-80" />
    </div>
  );
}
