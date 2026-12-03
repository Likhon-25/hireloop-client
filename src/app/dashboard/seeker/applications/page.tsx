import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { ApplicationsView } from "@/app/components/seeker/ApplicationsView";
import { applicationStats } from "@/lib/application";
import { getMyApplications } from "@/lib/api/applications";
import { auth } from "@/lib/auth";

// Applications and "3 days ago" labels should be fresh on every visit.
export const instant = false;

const MyApplicationsPage = async () => {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    redirect("/sign-in");
  }

  const applications = await getMyApplications(
    session.user.id,
    session.user.email,
  );

  return (
    <div className="mx-auto w-full min-w-0 max-w-[1120px]">
      <ApplicationsView
        applications={applications}
        stats={applicationStats(applications)}
      />
    </div>
  );
};

export default MyApplicationsPage;
