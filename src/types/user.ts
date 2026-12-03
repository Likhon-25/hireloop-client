// The three roles stored on a user document (Better Auth `role` field).
export const USER_ROLES = ["seeker", "recruiter", "admin"] as const;

export type UserRole = (typeof USER_ROLES)[number];

// The fields the admin users table reads from the backend. Accounts created
// before roles were introduced may have no `role` at all, so it stays optional.
export type AdminUser = {
  _id: string;
  name?: string;
  email: string;
  emailVerified?: boolean;
  role?: string;
  createdAt?: string;
  updatedAt?: string;
};
