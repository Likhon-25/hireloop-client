import { formatApplied } from "@/lib/application";
import type { Application, ApplicationListItem } from "@/types/application";

const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000";

// Every application from the API. An empty list keeps the page working even
// when the API is down.
const readApplications = async (): Promise<Application[]> => {
  try {
    const res = await fetch(`${BASE_URL}/applications`, {
      cache: "no-store",
    });

    if (!res.ok) return [];

    return await res.json();
  } catch {
    return [];
  }
};

// Newest first, with the "3 days ago" label worked out once on the server.
const withAppliedLabel = (
  applications: Application[],
): ApplicationListItem[] => {
  const now = Date.now();

  return applications
    .sort(
      (a, b) =>
        (new Date(b.appliedAt).getTime() || 0) -
        (new Date(a.appliedAt).getTime() || 0),
    )
    .map((application) => ({
      ...application,
      appliedLabel: formatApplied(application.appliedAt, now),
    }));
};

// Seeker dashboard: only the signed-in user's applications.
export const getMyApplications = async (
  userId: string,
  email?: string,
): Promise<ApplicationListItem[]> => {
  const applications = await readApplications();

  return withAppliedLabel(
    applications.filter(
      (application) =>
        application.userId === userId ||
        (Boolean(email) && application.email === email),
    ),
  );
};

// Recruiter dashboard: everyone who applied for one job.
export const getApplicationsForJob = async (
  jobId: string,
): Promise<ApplicationListItem[]> => {
  const applications = await readApplications();

  return withAppliedLabel(
    applications.filter((application) => application.jobId === jobId),
  );
};

// Recruiter dashboard: everyone who applied across a set of jobs.
export const getApplicationsForJobs = async (
  jobIds: string[],
): Promise<ApplicationListItem[]> => {
  const jobIdSet = new Set(jobIds);
  const applications = await readApplications();

  return withAppliedLabel(
    applications.filter((application) => jobIdSet.has(application.jobId)),
  );
};

// Recruiter Manage Jobs table: count applicants per jobId.
export const getApplicationCountsByJob = async (): Promise<
  Record<string, number>
> => {
  const applications = await readApplications();

  return applications.reduce<Record<string, number>>((counts, application) => {
    if (application.jobId) {
      counts[application.jobId] = (counts[application.jobId] ?? 0) + 1;
    }
    return counts;
  }, {});
};
