import type { AdminUser } from "@/types/user";

const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000";

// Every account, used by the admin user management table. An empty list keeps
// the page usable when the API is down.
export const getAllUsers = async (): Promise<AdminUser[]> => {
  try {
    const res = await fetch(`${BASE_URL}/users`, { cache: "no-store" });

    if (!res.ok) return [];

    return await res.json();
  } catch {
    return [];
  }
};

export const getUserPremiumById = async (userId: string) => {
  const response = await fetch(`${BASE_URL}/users/${userId}/premium`, {
    cache: "no-store",
  });
  if (!response.ok) {
    return { premium: false };
  }
  return response.json();
};
