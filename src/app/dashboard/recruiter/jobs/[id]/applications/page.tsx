import { headers } from "next/headers";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { PageHeader } from "@/app/components/PageHeader";
import { JobApplicationsTable } from "@/app/components/recruiter/JobApplicationsTable";
import { getApplicationsForJob } from "@/lib/api/applications";
import { getJob } from "@/lib/api/jobs";
import { auth } from "@/lib/auth";

// Applications come from the API on every request.
export const instant = false;

const JobApplicationsPage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;

  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    redirect("/sign-in");
  }

  const job = await getJob(id);

  if (!job) notFound();

  const applications = await getApplicationsForJob(id);
  const count = applications.length;

  return (
    <div className="mx-auto max-w-[1240px]">
      <PageHeader
        breadcrumb={[
          { label: "Manage Jobs", href: "/dashboard/recruiter/jobs" },
          { label: job.title, href: `/dashboard/recruiter/jobs/${job._id}` },
          { label: "Applications", className: "text-[#c3c0ff]" },
        ]}
        title="Applications"
        description={`${count} ${
          count === 1 ? "candidate has" : "candidates have"
        } applied for ${job.title}.`}
        meta={
          <p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-[#a0a0ab]">
            <span>{job.company}</span>
            <span className="size-1 rounded-full bg-[#5a5a60]" />
            <span>{job.type}</span>
            <span className="size-1 rounded-full bg-[#5a5a60]" />
            <span>{job.isRemote ? "Remote" : job.location || "On-site"}</span>
          </p>
        }
        action={
          <Link
            href="/dashboard/recruiter/jobs"
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-[#232327] bg-[#1e1e21] px-4 text-sm font-medium text-white transition-colors hover:bg-[#232327]"
          >
            <ArrowLeft className="size-4" />
            Back to jobs
          </Link>
        }
      />

      <JobApplicationsTable applications={applications} />

      <p className="mt-4 text-xs text-[#6e6e78]">
        Status changes are shown on this page only for now. Saving them to the
        database is the next step.
      </p>
    </div>
  );
};

export default JobApplicationsPage;
