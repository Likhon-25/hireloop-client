import { formatApplied } from "@/lib/application";
import type { Application, ApplicationListItem } from "@/types/application";

const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000";

// Reads every application and keeps only the ones that belong to this user.
// Newest applications first.
export const getMyApplications = async (
  userId: string,
): Promise<ApplicationListItem[]> => {
  try {
    const res = await fetch(`${BASE_URL}/applications`, {
      cache: "no-store",
    });

    if (!res.ok) return [];

    const applications: Application[] = await res.json();
    const now = Date.now();

    return applications
      .filter((application) => application.userId === userId)
      .sort(
        (a, b) =>
          (new Date(b.appliedAt).getTime() || 0) -
          (new Date(a.appliedAt).getTime() || 0),
      )
      .map((application) => ({
        ...application,
        appliedLabel: formatApplied(application.appliedAt, now),
      }));
  } catch {
    // The API may be down; an empty table is better than a crashed page.
    return [];
  }
};
