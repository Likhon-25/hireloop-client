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
): Promise<ApplicationListItem[]> => {
  const applications = await readApplications();

  return withAppliedLabel(
    applications.filter((application) => application.userId === userId),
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
