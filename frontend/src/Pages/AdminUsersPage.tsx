import Navbar from "../Component/layout/Navbar";
import Footer from "../Component/layout/Footer";
import { useUsers } from "../features/Users/useUsers";

const roleStyles = {
  student: "bg-sky-50 text-sky-700",
  instructor: "bg-violet-50 text-violet-700",
  admin: "bg-amber-50 text-amber-700",
};

export default function AdminUsersPage() {
  const {
    data: users = [],
    isPending,
    isError,
    refetch,
    isFetching,
  } = useUsers();
  const counts = {
    total: users.length,
    students: users.filter((user) => user.role === "student").length,
    instructors: users.filter((user) => user.role === "instructor").length,
    admins: users.filter((user) => user.role === "admin").length,
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-[#159b9d]">
              Administration
            </p>
            <h1 className="mt-1 text-3xl font-bold text-[#2D3E50]">
              User directory
            </h1>
            <p className="mt-2 text-muted-foreground">
              Review registered accounts and their current roles.
            </p>
          </div>
          <button
            type="button"
            onClick={() => refetch()}
            disabled={isFetching}
            className="rounded-lg border border-border px-4 py-2 text-sm font-semibold hover:bg-muted disabled:opacity-50"
          >
            {isFetching ? "Refreshing..." : "Refresh users"}
          </button>
        </div>

        {isPending ? (
          <div className="rounded-2xl border border-border bg-card p-10 text-center text-muted-foreground">
            Loading users...
          </div>
        ) : isError ? (
          <div
            role="alert"
            className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center text-red-700"
          >
            Unable to load the user directory. Check your admin session and try
            again.
          </div>
        ) : (
          <>
            <section
              aria-label="User statistics"
              className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4"
            >
              {[
                { label: "Total accounts", value: counts.total },
                { label: "Students", value: counts.students },
                { label: "Instructors", value: counts.instructors },
                { label: "Admins", value: counts.admins },
              ].map((item) => (
                <article
                  key={item.label}
                  className="rounded-2xl border border-border bg-card p-5"
                >
                  <p className="text-sm text-muted-foreground">{item.label}</p>
                  <p className="mt-2 text-3xl font-bold text-[#2D3E50]">
                    {item.value}
                  </p>
                </article>
              ))}
            </section>

            <section className="overflow-hidden rounded-2xl border border-border bg-card">
              <div className="border-b border-border px-5 py-4">
                <h2 className="font-semibold">Registered users</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {users.length} accounts returned by the admin users endpoint
                </p>
              </div>
              {users.length === 0 ? (
                <p className="p-10 text-center text-muted-foreground">
                  No users found.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[640px] text-left text-sm">
                    <thead className="bg-muted/60 text-xs uppercase tracking-wide text-muted-foreground">
                      <tr>
                        <th className="px-5 py-3 font-semibold">User</th>
                        <th className="px-5 py-3 font-semibold">Role</th>
                        <th className="px-5 py-3 font-semibold">Joined</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {users.map((user) => (
                        <tr key={user._id} className="hover:bg-muted/30">
                          <td className="px-5 py-4">
                            <p className="font-semibold text-[#2D3E50]">
                              {user.name}
                            </p>
                            <p className="mt-1 text-muted-foreground">
                              {user.email}
                            </p>
                          </td>
                          <td className="px-5 py-4">
                            <span
                              className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize ${roleStyles[user.role]}`}
                            >
                              {user.role}
                            </span>
                          </td>
                          <td className="px-5 py-4 text-muted-foreground">
                            {user.createdAt
                              ? new Date(user.createdAt).toLocaleDateString()
                              : "—"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
            <p className="mt-4 text-xs text-muted-foreground">
              This is a read-only directory. The current backend exposes GET
              /user for admins, but does not yet provide endpoints to change
              roles, suspend, or delete accounts.
            </p>
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}
