import type { ApplicationStatus, NewApplication } from "@/types/application";

const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000";

export async function applyToAJob(data: NewApplication) {
  const response = await fetch(`${BASE_URL}/applications`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  return response.json();
}

export async function getApplicationCount(userId: string) {
  const response = await fetch(
    `${BASE_URL}/applications/count?userId=${userId}`,
  );
  return response.json();
}

export async function updateApplicationStatus(
  applicationId: string,
  status: ApplicationStatus,
) {
  const response = await fetch(`${BASE_URL}/applications/${applicationId}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ status }),
  });

  if (!response.ok) {
    throw new Error("Failed to update application status");
  }

  return response.json();
}
