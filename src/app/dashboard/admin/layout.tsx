import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";

// The admin section is only for administrators. Anyone else is sent back to
// their own dashboard instead of seeing admin data.
export const instant = false;

// Where a signed-in non-admin belongs.
const dashboardForRole = (role?: string) =>
  role === "recruiter" ? "/dashboard/recruiter" : "/dashboard/seeker";

const AdminLayout = async ({ children }: { children: React.ReactNode }) => {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    redirect("/sign-in");
  }

  if (session.user.role !== "admin") {
    redirect(dashboardForRole(session.user.role));
  }

  return <>{children}</>;
};

export default AdminLayout;
