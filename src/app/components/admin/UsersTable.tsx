import { UserRoleSelect } from "@/app/components/admin/UserRoleSelect";
import { formatJoined, roleColor, userInitials } from "@/lib/user";
import { cn } from "@/lib/utils";
import type { AdminUser, UserRole } from "@/types/user";

const thClasses =
  "px-4 py-3.5 text-left text-[11px] font-medium tracking-wider whitespace-nowrap text-[#a0a0ab]";

type UsersTableProps = {
  users: AdminUser[];
  emptyMessage: string;
  // The role currently selected for a user (it may not be saved yet).
  roleOf: (user: AdminUser) => UserRole;
  onRoleChange: (user: AdminUser, role: UserRole) => void;
};

// The user management table. Only the role dropdown is interactive, so the
// rest of the row stays simple markup.
export function UsersTable({
  users,
  emptyMessage,
  roleOf,
  onRoleChange,
}: UsersTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead className="bg-[#0b0b0c]">
          <tr>
            <th className={cn(thClasses, "pl-5")}>USER</th>
            <th className={thClasses}>ROLE</th>
            <th className={cn(thClasses, "hidden md:table-cell")}>JOINED</th>
            <th className={cn(thClasses, "hidden pr-5 sm:table-cell")}>
              EMAIL STATUS
            </th>
          </tr>
        </thead>

        <tbody>
          {users.length === 0 ? (
            <tr>
              <td
                colSpan={4}
                className="px-5 py-16 text-center text-sm text-[#a0a0ab]"
              >
                {emptyMessage}
              </td>
            </tr>
          ) : null}

          {users.map((user) => {
            const role = roleOf(user);
            const color = roleColor(role);

            return (
              <tr
                key={user._id}
                className="border-t border-[#232327] transition-colors hover:bg-white/[0.02]"
              >
                {/* Avatar, name and email */}
                <td className="py-4 pr-4 pl-5">
                  <div className="flex items-center gap-3">
                    <span
                      className="flex size-9 shrink-0 items-center justify-center rounded-full border text-xs font-semibold"
                      style={{
                        backgroundColor: `${color}1a`,
                        borderColor: `${color}40`,
                        color,
                      }}
                    >
                      {userInitials(user)}
                    </span>

                    <div className="min-w-0">
                      <p className="truncate text-[13px] font-medium text-white">
                        {user.name || "Unnamed user"}
                      </p>
                      <p className="truncate text-xs text-[#a0a0ab]">
                        {user.email}
                      </p>
                      {/* The Joined column is hidden on phones, so the date
                          moves under the email there. */}
                      <p className="text-xs text-[#5a5a60] md:hidden">
                        Joined {formatJoined(user.createdAt)}
                      </p>
                    </div>
                  </div>
                </td>

                {/* Role — the control that will update the database later */}
                <td className="px-4 py-4">
                  <UserRoleSelect
                    value={role}
                    label={user.name || user.email}
                    onChange={(next) => onRoleChange(user, next)}
                  />
                </td>

                {/* Joined */}
                <td className="hidden px-4 py-4 text-[13px] whitespace-nowrap text-[#a0a0ab] md:table-cell">
                  {formatJoined(user.createdAt)}
                </td>

                {/* Email status */}
                <td className="hidden px-4 py-4 pr-5 sm:table-cell">
                  <span
                    className={cn(
                      "inline-flex h-[22px] items-center rounded-md border px-2.5 text-xs font-medium whitespace-nowrap",
                      user.emailVerified
                        ? "border-[#22c55e]/30 bg-[#22c55e]/15 text-[#22c55e]"
                        : "border-white/10 bg-white/5 text-[#a0a0ab]",
                    )}
                  >
                    {user.emailVerified ? "Verified" : "Unverified"}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
