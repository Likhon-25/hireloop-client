"use client";

import { useState } from "react";
import { toast } from "sonner";

import { normalizeStatus, statusStyle } from "@/lib/application";
import { cn } from "@/lib/utils";
import {
  APPLICATION_STATUSES,
  type ApplicationListItem,
} from "@/types/application";

// The coloured dropdown in the Status column. The database update is added
// later, so for now changing it only updates this view.
export function ApplicantStatusSelect({
  application,
}: {
  application: ApplicationListItem;
}) {
  const [status, setStatus] = useState(normalizeStatus(application.status));
  const style = statusStyle(status);

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const next = normalizeStatus(event.target.value);
    setStatus(next);

    // TODO: PATCH /applications/:id with { status: next } when the backend
    // update endpoint is ready. Until then nothing is saved.
    toast.info(`Status set to ${next}`, {
      description: "Saving this change to the database comes next.",
    });
  };

  return (
    <select
      value={status}
      onChange={handleChange}
      aria-label={`Application status for ${
        application.name || application.email
      }`}
      className={cn(
        "h-8 cursor-pointer rounded-md border px-2.5 text-xs font-medium outline-none focus-visible:ring-2 focus-visible:ring-white/30",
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
  );
}
