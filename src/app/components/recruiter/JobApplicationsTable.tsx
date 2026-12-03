import { ApplicantStatusSelect } from "@/app/components/recruiter/ApplicantStatusSelect";
import { cn } from "@/lib/utils";
import type { ApplicationListItem } from "@/types/application";

const thClasses =
  "px-4 py-3.5 text-left text-[11px] font-medium tracking-wider whitespace-nowrap text-[#a0a0ab]";

// The recruiter view of everyone who applied for one job.
// Only the status dropdown is interactive, so the table itself stays a
// server component.
export function JobApplicationsTable({
  applications,
}: {
  applications: ApplicationListItem[];
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#232327] bg-[#151516]">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-[#0b0b0c]">
            <tr>
              <th className={cn(thClasses, "pl-5")}>APPLICANT</th>
              <th className={cn(thClasses, "hidden sm:table-cell")}>APPLIED</th>
              <th className={cn(thClasses, "pr-5")}>STATUS</th>
            </tr>
          </thead>

          <tbody>
            {applications.length === 0 ? (
              <tr>
                <td
                  colSpan={3}
                  className="px-5 py-16 text-center text-sm text-[#a0a0ab]"
                >
                  No applications yet. Applicants will appear here as soon as
                  they apply.
                </td>
              </tr>
            ) : null}

            {applications.map((application) => {
              const name = application.name || "Unnamed applicant";

              return (
                <tr
                  key={
                    application._id ??
                    `${application.userId}-${application.appliedAt}`
                  }
                  className="border-t border-[#232327] transition-colors hover:bg-white/[0.02]"
                >
                  {/* Applicant name + email */}
                  <td className="py-4 pr-4 pl-5">
                    <div className="flex items-center gap-3">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#5c53fe]/15 text-xs font-semibold text-[#9b95ff] ring-1 ring-[#5c53fe]/25 ring-inset">
                        {name.charAt(0).toUpperCase()}
                      </span>

                      <div className="min-w-0">
                        <p className="truncate text-[13px] font-medium text-white">
                          {name}
                        </p>
                        <p className="truncate text-xs text-[#a0a0ab]">
                          {application.email}
                        </p>
                        {/* The Applied column is hidden on phones, so the
                            relative date moves under the email there. */}
                        <p className="text-xs text-[#5a5a60] sm:hidden">
                          Applied {application.appliedLabel}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Applied */}
                  <td className="hidden px-4 py-4 text-[13px] whitespace-nowrap text-[#a0a0ab] sm:table-cell">
                    {application.appliedLabel}
                  </td>

                  {/* Status */}
                  <td className="py-4 pr-5 pl-4">
                    <ApplicantStatusSelect application={application} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
