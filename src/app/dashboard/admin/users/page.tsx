import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { UsersManagement } from "@/app/components/admin/UsersManagement";
import { getAllUsers } from "@/lib/api/user";
import { auth } from "@/lib/auth";

// Users are read from the API on every request.
export const instant = false;

const AdminUsersPage = async () => {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    redirect("/sign-in");
  }

  const users = await getAllUsers();

  return (
    <div className="mx-auto w-full min-w-0 max-w-[1240px]">
      <UsersManagement users={users} />
    </div>
  );
};

export default AdminUsersPage;
