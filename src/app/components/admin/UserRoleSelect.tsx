import { ChevronDown } from "lucide-react";

import { roleLabel, roleStyle } from "@/lib/user";
import { cn } from "@/lib/utils";
import { USER_ROLES, type UserRole } from "@/types/user";

type UserRoleSelectProps = {
  value: UserRole;
  // Used for the screen-reader label, e.g. the user's name.
  label: string;
  onChange: (role: UserRole) => void;
};

// The coloured role dropdown in every row. It is a plain controlled select so
// the parent page owns the value and can save it later.
export function UserRoleSelect({
  value,
  label,
  onChange,
}: UserRoleSelectProps) {
  const style = roleStyle(value);

  return (
    <div className="relative inline-flex items-center">
      <select
        value={value}
        onChange={(event) => onChange(event.target.value as UserRole)}
        aria-label={`Role for ${label}`}
        title="Change role"
        className={cn(
          "h-8 cursor-pointer appearance-none rounded-md border pr-7 pl-3 text-xs font-medium outline-none focus-visible:ring-2 focus-visible:ring-white/30",
          style.className,
        )}
      >
        {USER_ROLES.map((role) => (
          <option
            key={role}
            value={role}
            className="bg-[#141418] text-[#ededef]"
          >
            {roleLabel(role)}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-2.5 size-3.5 text-current opacity-80" />
    </div>
  );
}
