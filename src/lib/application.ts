import {
  APPLICATION_STATUSES,
  type Application,
  type ApplicationStatus,
} from "@/types/application";

// The colored status pills from the Figma table.
const STATUS_STYLES: Record<
  ApplicationStatus,
  { label: string; className: string }
> = {
  Pending: {
    label: "Pending",
    className: "border-[#f59e0b]/30 bg-[#f59e0b]/15 text-[#f59e0b]",
  },
  Waiting: {
    label: "Waiting",
    className: "border-[#eab308]/30 bg-[#eab308]/15 text-[#eab308]",
  },
  Reviewed: {
    label: "Reviewed",
    className: "border-[#a78bfa]/30 bg-[#a78bfa]/15 text-[#a78bfa]",
  },
  Shortlisted: {
    label: "Shortlisted",
    className: "border-[#60a5fa]/30 bg-[#60a5fa]/15 text-[#60a5fa]",
  },
  Interview: {
    label: "Interview",
    className: "border-[#38bdf8]/30 bg-[#38bdf8]/15 text-[#38bdf8]",
  },
  Offered: {
    label: "Offered",
    className: "border-[#22c55e]/30 bg-[#22c55e]/15 text-[#22c55e]",
  },
  Rejected: {
    label: "Rejected",
    className: "border-[#ef4444]/30 bg-[#ef4444]/15 text-[#ef4444]",
  },
};

// "Review" was used by an older apply flow; treat it as Pending.
const LEGACY_STATUSES: Record<string, ApplicationStatus> = {
  Review: "Pending",
};

// Unknown values from old data still get a neutral pill instead of crashing.
export const statusStyle = (status?: string) => {
  const normalized = LEGACY_STATUSES[status ?? ""] ?? status;

  return (
    STATUS_STYLES[normalized as ApplicationStatus] ?? {
      label: status || "Unknown",
      className: "border-white/10 bg-white/5 text-[#a0a0ab]",
    }
  );
};

// The status dropdown needs a value that is always one of the six statuses.
// Old "Review" rows become Pending, and anything unexpected also becomes Pending.
export const normalizeStatus = (status?: string): ApplicationStatus => {
  const normalized = LEGACY_STATUSES[status ?? ""] ?? status;

  return (APPLICATION_STATUSES as readonly string[]).includes(normalized ?? "")
    ? (normalized as ApplicationStatus)
    : "Pending";
};

// A job only stores isRemote, so that decides the work mode.
export const workModeLabel = (isRemote?: boolean) =>
  isRemote ? "Remote" : "On-site";

// Only real Mongo ids have a job details page.
export const jobDetailsHref = (jobId?: string) =>
  jobId && /^[a-f0-9]{24}$/i.test(jobId)
    ? `/browse-jobs/${jobId}`
    : "/browse-jobs";

// "2026-11-20T10:00:00.000Z" -> "1 day ago". `now` comes from the server so
// the client never calls Date.now() during render.
export const formatApplied = (value: string | undefined, now: number) => {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "—";

  const diffMs = Math.max(0, now - date.getTime());
  const minutes = Math.floor(diffMs / 60_000);

  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes} ${minutes === 1 ? "min" : "mins"} ago`;

  const hours = Math.floor(minutes / 60);

  if (hours < 24) return `${hours} ${hours === 1 ? "hour" : "hours"} ago`;

  const days = Math.floor(hours / 24);

  if (days === 1) return "1 day ago";
  if (days < 7) return `${days} days ago`;

  const weeks = Math.floor(days / 7);

  return weeks === 1 ? "1 week ago" : `${weeks} weeks ago`;
};

// The four stat cards above the table.
export const applicationStats = (applications: Application[]) => {
  const count = (status: ApplicationStatus) =>
    applications.filter((application) => application.status === status).length;

  const total = applications.length;
  const offered = count("Offered");

  return {
    total,
    shortlisted: count("Shortlisted"),
    interviews: count("Interview"),
    successRate: total ? Math.round((offered / total) * 100) : 0,
  };
};
