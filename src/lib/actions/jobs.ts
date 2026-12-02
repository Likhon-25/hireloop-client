import type { JobFormData } from "@/types/job";

const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000";

export const createJob = async (data: JobFormData & { userId?: string }) => {
  const res = await fetch(`${BASE_URL}/jobs`, {
    method: "POST",
    headers: {
      "Content-type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return res.json();
};

export const getJobCount = async (userId: string) => {
  const res = await fetch(`${BASE_URL}/jobs/count?userId=${userId}`, {
    cache: "no-store",
  });

  return res.json();
};

export const updateJob = async (jobId: string, data: JobFormData) => {
  const res = await fetch(`${BASE_URL}/jobs/${jobId}`, {
    method: "PATCH",
    headers: {
      "Content-type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return res.json();
};

export const deleteJob = async (jobId: string) => {
  const res = await fetch(`${BASE_URL}/jobs/${jobId}`, {
    method: "DELETE",
  });

  return res.json();
};
