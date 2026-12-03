import type { Job, JobFormData, JobStatus } from "@/types/job";

// Dropdown options used by the job form.
export const JOB_CATEGORIES = [
  "Engineering & Tech",
  "Design & Creative",
  "Product & Management",
  "Marketing & Sales",
  "Finance & Accounting",
  "Customer Support",
  "Other",
];

export const JOB_TYPES = ["Full-time", "Part-time", "Contract", "Internship"];

export const JOB_FREQUENCIES = ["per hour", "per month", "per year"];

// Each category gets its own accent, used for company logos and labels.
const CATEGORY_COLORS: Record<string, string> = {
  "Engineering & Tech": "#38bdf8",
  "Design & Creative": "#f97316",
  "Product & Management": "#5c53fe",
  "Marketing & Sales": "#c3c0ff",
  "Finance & Accounting": "#4ade80",
  "Customer Support": "#818cf8",
  Other: "#a0a0ab",
};

export const categoryColor = (category: string) =>
  CATEGORY_COLORS[category] ?? CATEGORY_COLORS.Other;

// 25000 -> "25,000". Empty or non-numeric values are shown as they are.
export const formatMoney = (value: string) => {
  const amount = Number(value);

  return value && !Number.isNaN(amount)
    ? amount.toLocaleString("en-US")
    : value || "—";
};

// "2026-12-31" -> "Dec 31, 2026"
export const formatDeadline = (value: string) =>
  value
    ? new Date(`${value}T00:00:00`).toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
      })
    : "—";

// "$25 – $40 / hour"
export const formatSalary = (job: JobFormData) => {
  const frequency = job.frequency
    ? ` / ${job.frequency.replace("per ", "")}`
    : "";

  return `$${formatMoney(job.minSalary)} – $${formatMoney(job.maxSalary)}${frequency}`;
};

// "Dhaka, BD (Remote)" for remote jobs, otherwise just the location.
export const locationLabel = (job: JobFormData) => {
  if (!job.location) return "";

  return job.isRemote ? `${job.location} (Remote)` : job.location;
};

// Splits a textarea value into clean lines and drops any leading bullet marks.
export const toBulletList = (value?: string) =>
  (value ?? "")
    .split("\n")
    .map((line) => line.replace(/^[-•*]\s*/, "").trim())
    .filter(Boolean);

// "Figma, UI/UX Design" -> ["Figma", "UI/UX Design"]
export const toTagList = (value?: string) =>
  (value ?? "")
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);

// True when the deadline day is already over.
// "2026-12-03" stays open for the whole of Dec 3, so it is not past yet.
export const isPastDeadline = (deadline?: string) => {
  if (!deadline) return false;

  // Date-only values ("2026-12-03") are compared with the end of that day.
  // Longer values already include a time, so they are used as they are.
  const end =
    deadline.length === 10
      ? new Date(`${deadline}T23:59:59`)
      : new Date(deadline);

  return !Number.isNaN(end.getTime()) && end < new Date();
};

// A stored status wins; otherwise the deadline decides.
export const getJobStatus = (
  job: Pick<Job, "status" | "deadline">,
): JobStatus => {
  if (job.status === "Active" || job.status === "Expired") return job.status;

  return isPastDeadline(job.deadline) ? "Expired" : "Active";
};

// The form needs plain strings, so missing values fall back to a default.
export const toFormValues = (job: Partial<Job>): JobFormData => ({
  title: job.title ?? "",
  company: job.company ?? "",
  recruiterId: job.recruiterId ?? "",
  category: job.category ?? "",
  type: job.type ?? "Full-time",
  isRemote: Boolean(job.isRemote),
  location: job.location ?? "",
  deadline: job.deadline ?? "",
  minSalary: String(job.minSalary ?? ""),
  maxSalary: String(job.maxSalary ?? ""),
  frequency: job.frequency ?? "per hour",
  responsibilities: job.responsibilities ?? "",
  qualifications: job.qualifications ?? "",
  skills: job.skills ?? "",
  benefits: job.benefits ?? "",
});
