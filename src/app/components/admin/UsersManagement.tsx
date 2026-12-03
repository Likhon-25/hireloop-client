"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { toast } from "sonner";

import { PageHeader } from "@/app/components/PageHeader";
import { UserStats } from "@/app/components/admin/UserStats";
import { UsersTable } from "@/app/components/admin/UsersTable";
import { normalizeUserRole, roleLabel, userStats } from "@/lib/user";
import { cn } from "@/lib/utils";
import type { AdminUser, UserRole } from "@/types/user";

type RoleFilter = UserRole | "all";

const roleFilters: { id: RoleFilter; label: string }[] = [
  { id: "all", label: "All Users" },
  { id: "admin", label: "Admins" },
  { id: "recruiter", label: "Recruiters" },
  { id: "seeker", label: "Seekers" },
];

// Header, stats, search, role filter and the table all live here because they
// share the same state.
export function UsersManagement({ users }: { users: AdminUser[] }) {
  const [filter, setFilter] = useState<RoleFilter>("all");
  const [search, setSearch] = useState("");

  // A chosen role is remembered until the database update is wired up, so the
  // stats and the filter react right away.
  const [roles, setRoles] = useState<Record<string, UserRole>>(() =>
    Object.fromEntries(
      users.map((user) => [user._id, normalizeUserRole(user.role)]),
    ),
  );

  const roleOf = (user: AdminUser) =>
    roles[user._id] ?? normalizeUserRole(user.role);

  const handleRoleChange = (user: AdminUser, role: UserRole) => {
    setRoles((current) => ({ ...current, [user._id]: role }));

    // TODO: PATCH /users/:id with { role } when the update endpoint is ready.
    toast.info(`Role set to ${roleLabel(role)}`, {
      description: "Saving this change to the database comes next.",
    });
  };

  const visible = useMemo(() => {
    const term = search.trim().toLowerCase();

    return users.filter((user) => {
      const role = roles[user._id] ?? normalizeUserRole(user.role);

      if (filter !== "all" && role !== filter) return false;
      if (!term) return true;

      return [user.name, user.email].join(" ").toLowerCase().includes(term);
    });
  }, [users, filter, search, roles]);

  const stats = useMemo(
    () =>
      userStats(
        users.map((user) => ({
          role: roles[user._id] ?? normalizeUserRole(user.role),
        })),
      ),
    [users, roles],
  );

  const emptyMessage = search.trim()
    ? "No users match your search."
    : filter === "all"
      ? "No users found."
      : "No users with this role yet.";

  return (
    <div className="space-y-6">
      <PageHeader
        className="mb-0"
        breadcrumb={[
          { label: "Admin", href: "/dashboard/admin" },
          { label: "User Management", className: "text-[#c3c0ff]" },
        ]}
        title="User Management"
        description="See everyone on HireLoop and switch each account between job seeker, recruiter and administrator."
        descriptionClassName="max-w-[560px]"
        action={
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative w-full sm:w-[240px]">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-[#c4c7c8]" />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search by name or email..."
                aria-label="Search users"
                className="h-[42px] w-full rounded-lg border border-white/10 bg-[#0c0c0f] pr-3 pl-9 text-[13px] text-[#ededef] placeholder:text-[#828997] focus:border-white/20 focus:outline-none"
              />
            </div>

            <div
              role="tablist"
              aria-label="Filter users by role"
              className="flex h-[42px] items-center gap-1 rounded-lg border border-white/[0.07] bg-[#1a1a1f] p-[5px]"
            >
              {roleFilters.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === item.id}
                  onClick={() => setFilter(item.id)}
                  className={cn(
                    "h-8 rounded-md px-3.5 text-[13px] whitespace-nowrap transition-colors",
                    filter === item.id
                      ? "border border-white/10 bg-[#222228] text-[#ededef]"
                      : "border border-transparent text-[#a0a0ab] hover:text-[#ededef]",
                  )}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        }
      />

      <UserStats stats={stats} />

      <div className="overflow-hidden rounded-2xl border border-[#232327] bg-[#151516]">
        <UsersTable
          users={visible}
          emptyMessage={emptyMessage}
          roleOf={roleOf}
          onRoleChange={handleRoleChange}
        />

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-[#232327] bg-[#0b0b0c] px-5 py-3.5">
          <p className="text-[13px] text-[#a0a0ab]">
            Showing {visible.length} of {users.length} users
          </p>
          <p className="text-xs text-[#5a5a60]">
            Role changes are not saved to the database yet.
          </p>
        </footer>
      </div>
    </div>
  );
}
