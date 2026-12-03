import { headers } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Briefcase } from "lucide-react";

import { PageHeader } from "@/app/components/PageHeader";
import { JobApplicationsTable } from "@/app/components/recruiter/JobApplicationsTable";
import { getApplicationsForJobs } from "@/lib/api/applications";
import { getJobs } from "@/lib/api/jobs";
import { auth } from "@/lib/auth";

// Applications come from the API on every request.
export const instant = false;

const RecruiterApplicationsPage = async () => {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    redirect("/sign-in");
  }

  const allJobs = await getJobs();
  const recruiterJobIds = allJobs
    .filter((job) => (job.recruiterId || job.userId) === session.user.id)
    .map((job) => job._id);

  const applications = await getApplicationsForJobs(recruiterJobIds);
  const count = applications.length;

  return (
    <div className="mx-auto max-w-[1240px]">
      <PageHeader
        breadcrumb={[
          { label: "Recruiter", href: "/dashboard/recruiter" },
          { label: "Applications", className: "text-[#c3c0ff]" },
        ]}
        title="Job Applications"
        description={`Review and update status for ${count} ${
          count === 1 ? "candidate" : "candidates"
        } across your job posts.`}
        action={
          <Link
            href="/dashboard/recruiter/jobs"
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-[#232327] bg-[#1e1e21] px-4 text-sm font-medium text-white transition-colors hover:bg-[#232327]"
          >
            <Briefcase className="size-4" />
            Manage Jobs
          </Link>
        }
      />

      <JobApplicationsTable applications={applications} showJob />
    </div>
  );
};

export default RecruiterApplicationsPage;
