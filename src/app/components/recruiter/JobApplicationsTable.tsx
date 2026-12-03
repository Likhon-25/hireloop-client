import { ApplicantStatusSelect } from "@/app/components/recruiter/ApplicantStatusSelect";
import { ApplicationStatusPill } from "@/app/components/seeker/ApplicationStatusPill";
import { normalizeStatus } from "@/lib/application";
import { cn } from "@/lib/utils";
import type { ApplicationListItem } from "@/types/application";

const thClasses =
  "px-4 py-3.5 text-left text-[11px] font-medium tracking-wider whitespace-nowrap text-[#a0a0ab]";

// The recruiter view of everyone who applied for a job (or across all jobs).
// Only the status dropdown is interactive, so the table itself stays a
// server component.
export function JobApplicationsTable({
  applications,
  showJob = false,
}: {
  applications: ApplicationListItem[];
  showJob?: boolean;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#232327] bg-[#151516]">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-[#0b0b0c]">
            <tr>
              <th className={cn(thClasses, "pl-5")}>APPLICANT</th>
              {showJob ? (
                <th className={cn(thClasses, "hidden md:table-cell")}>JOB</th>
              ) : null}
              <th className={cn(thClasses, "hidden sm:table-cell")}>APPLIED</th>
              <th className={cn(thClasses, "pr-5")}>CHANGE STATUS</th>
            </tr>
          </thead>

          <tbody>
            {applications.length === 0 ? (
              <tr>
                <td
                  colSpan={showJob ? 4 : 3}
                  className="px-5 py-16 text-center text-sm text-[#a0a0ab]"
                >
                  No applications yet. Applicants will appear here as soon as
                  they apply.
                </td>
              </tr>
            ) : null}

            {applications.map((application) => {
              const name = application.name || "Unnamed applicant";
              const status = normalizeStatus(application.status);

              return (
                <tr
                  key={
                    application._id ??
                    `${application.userId}-${application.appliedAt}`
                  }
                  className="border-t border-[#232327] transition-colors hover:bg-white/[0.02]"
                >
                  {/* Applicant name + email + status pill */}
                  <td className="py-4 pr-4 pl-5">
                    <div className="flex items-center gap-3">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#5c53fe]/15 text-xs font-semibold text-[#9b95ff] ring-1 ring-[#5c53fe]/25 ring-inset">
                        {name.charAt(0).toUpperCase()}
                      </span>

                      <div className="min-w-0">
                        <p className="truncate text-[13px] font-medium text-white">
                          {name}
                        </p>
                        <div className="mt-0.5 flex flex-wrap items-center gap-2">
                          <p className="truncate text-xs text-[#a0a0ab]">
                            {application.email}
                          </p>
                          <ApplicationStatusPill status={status} />
                        </div>
                        {showJob ? (
                          <p className="mt-0.5 truncate text-xs text-[#c3c0ff] md:hidden">
                            {application.jobTitle}
                          </p>
                        ) : null}
                        {/* The Applied column is hidden on phones, so the
                            relative time moves under the email there. */}
                        <p className="mt-0.5 text-xs text-[#5a5a60] sm:hidden">
                          Applied {application.appliedLabel}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Job title + company when viewing across all jobs */}
                  {showJob ? (
                    <td className="hidden px-4 py-4 md:table-cell">
                      <p className="truncate text-[13px] font-medium text-white">
                        {application.jobTitle}
                      </p>
                      <p className="truncate text-xs text-[#a0a0ab]">
                        {application.companyName}
                      </p>
                    </td>
                  ) : null}

                  {/* Applied */}
                  <td className="hidden px-4 py-4 text-[13px] whitespace-nowrap text-[#a0a0ab] sm:table-cell">
                    {application.appliedLabel}
                  </td>

                  {/* Status selector */}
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
