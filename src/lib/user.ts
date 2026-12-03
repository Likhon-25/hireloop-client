import { USER_ROLES, type UserRole } from "@/types/user";

// The three roles as the rest of the app names them.
const ROLE_LABELS: Record<UserRole, string> = {
  seeker: "Job Seeker",
  recruiter: "Recruiter",
  admin: "Administrator",
};

// One colour per role, reusing the pill palette from the application statuses.
// `className` is for badges and `color` for avatars and stat cards.
const ROLE_STYLES: Record<
  UserRole,
  { label: string; className: string; color: string }
> = {
  admin: {
    label: ROLE_LABELS.admin,
    className: "border-[#a78bfa]/30 bg-[#a78bfa]/15 text-[#a78bfa]",
    color: "#a78bfa",
  },
  recruiter: {
    label: ROLE_LABELS.recruiter,
    className: "border-[#60a5fa]/30 bg-[#60a5fa]/15 text-[#60a5fa]",
    color: "#60a5fa",
  },
  seeker: {
    label: ROLE_LABELS.seeker,
    className: "border-[#22c55e]/30 bg-[#22c55e]/15 text-[#22c55e]",
    color: "#22c55e",
  },
};

// Old accounts have no role and unexpected values should not break the table,
// so anything that is not one of the three roles is treated as a seeker.
export const normalizeUserRole = (role?: string): UserRole =>
  (USER_ROLES as readonly string[]).includes(role ?? "")
    ? (role as UserRole)
    : "seeker";

export const roleStyle = (role?: string) =>
  ROLE_STYLES[normalizeUserRole(role)];

export const roleLabel = (role?: string) => roleStyle(role).label;

export const roleColor = (role?: string) => roleStyle(role).color;

// "Kiayada Jordan" -> "KJ", "seeker1@hireloop.test" -> "SE".
export const userInitials = (user: { name?: string; email: string }) => {
  const source = user.name?.trim() || user.email;
  const parts = source.split(/[\s@._-]+/).filter(Boolean);

  return (
    parts.length > 1 ? `${parts[0][0]}${parts[1][0]}` : source.slice(0, 2)
  ).toUpperCase();
};

// "2026-11-07T06:28:07.934Z" -> "Nov 07, 2026"
export const formatJoined = (value?: string) => {
  if (!value) return "—";

  const date = new Date(value);

  return Number.isNaN(date.getTime())
    ? "—"
    : date.toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
      });
};

// The four cards above the users table.
export const userStats = (users: { role?: string }[]) => {
  const count = (role: UserRole) =>
    users.filter((user) => normalizeUserRole(user.role) === role).length;

  return {
    total: users.length,
    admins: count("admin"),
    recruiters: count("recruiter"),
    seekers: count("seeker"),
  };
};
