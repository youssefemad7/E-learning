import { useState } from "react";
import type { FormEvent } from "react";

import Navbar from "../Component/layout/Navbar";
import Footer from "../Component/layout/Footer";

import { useUsers } from "../features/Users/useUsers";
import { useCreateUser } from "../features/Users/useCreateUser";
import { useUpdateUser } from "../features/Users/useUpdateUser";

import type {
  AdminUser,
  ManagedUserRole,
  UpdateUserDto,
  UserRole,
} from "../services/ApiUsers";

const roleStyles: Record<UserRole, string> = {
  student: "bg-sky-50 text-sky-700",
  instructor: "bg-violet-50 text-violet-700",
  admin: "bg-amber-50 text-amber-700",
};

export default function AdminUsersPage() {
  // 1. Filters
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<UserRole | "">("");

  // 2. Create form
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [newUserRole, setNewUserRole] = useState<ManagedUserRole>("student");

  // 3. Edit form
  const [editingUserId, setEditingUserId] = useState("");
  const [editingName, setEditingName] = useState("");
  const [editingEmail, setEditingEmail] = useState("");
  const [editingRole, setEditingRole] = useState<ManagedUserRole>("student");

  // 4. React Query hooks
  const {
    data: users = [],
    isPending,
    isError,
    refetch,
    isFetching,
  } = useUsers(
    search,
    roleFilter === "admin" ? undefined : roleFilter || undefined,
  );

  const { create, isPending: isCreating } = useCreateUser();

  const { update, isPending: isUpdating } = useUpdateUser();

  // 5. Statistics
  const counts = {
    total: users.length,
    students: users.filter((user) => user.role === "student").length,
    instructors: users.filter((user) => user.role === "instructor").length,
    admins: users.filter((user) => user.role === "admin").length,
    inactive: users.filter((user) => !user.isActive).length,
  };

  // 6. Create a new user
  const handleCreate = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    create(
      {
        name: name.trim(),
        email: email.trim(),
        password,
        role: newUserRole,
      },
      {
        onSuccess: () => {
          setName("");
          setEmail("");
          setPassword("");
          setNewUserRole("student");
        },
      },
    );
  };

  // 7. Start editing a user
  const startEditing = (user: AdminUser) => {
    setEditingUserId(user._id);
    setEditingName(user.name);
    setEditingEmail(user.email);
    setEditingRole(user.role === "instructor" ? "instructor" : "student");
  };

  // 8. Cancel editing
  const cancelEditing = () => {
    setEditingUserId("");
    setEditingName("");
    setEditingEmail("");
    setEditingRole("student");
  };

  // 9. Save user changes
  const handleUpdate = () => {
    if (!editingUserId) return;

    const updateUserDto: UpdateUserDto = {
      name: editingName.trim(),
      email: editingEmail.trim(),
      role: editingRole,
    };

    update(
      {
        userId: editingUserId,
        updateUserDto,
      },
      {
        onSuccess: () => {
          cancelEditing();
        },
      },
    );
  };

  // 10. Activate / Deactivate account
  const toggleUserStatus = (user: AdminUser) => {
    const nextStatus = !user.isActive;

    const confirmed = window.confirm(
      `Are you sure you want to ${
        nextStatus ? "activate" : "deactivate"
      } ${user.name}'s account?`,
    );

    if (!confirmed) return;

    update({
      userId: user._id,
      updateUserDto: {
        isActive: nextStatus,
      },
    });
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
        {/* Page heading */}
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-[#159b9d]">
              Administration
            </p>

            <h1 className="mt-1 text-3xl font-bold text-[#2D3E50]">
              User management
            </h1>

            <p className="mt-2 text-muted-foreground">
              Manage registered users, their roles, and account status.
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

        {/* Statistics */}
        <section
          aria-label="User statistics"
          className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5"
        >
          {[
            { label: "Total accounts", value: counts.total },
            { label: "Students", value: counts.students },
            { label: "Instructors", value: counts.instructors },
            { label: "Admins", value: counts.admins },
            { label: "Inactive accounts", value: counts.inactive },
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

        {/* Create user */}
        <section className="mb-8 rounded-2xl border border-border bg-card p-6">
          <h2 className="mb-2 text-xl font-bold">Create user</h2>

          <p className="mb-6 text-sm text-muted-foreground">
            Create a new student or instructor account.
          </p>

          <form
            onSubmit={handleCreate}
            className="grid gap-4 md:grid-cols-2 lg:grid-cols-4"
          >
            <label className="block text-sm font-medium">
              Full name
              <input
                type="text"
                required
                minLength={2}
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="mt-2 w-full rounded-lg border border-border bg-background px-4 py-3"
                placeholder="Enter full name"
              />
            </label>

            <label className="block text-sm font-medium">
              Email
              <input
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="mt-2 w-full rounded-lg border border-border bg-background px-4 py-3"
                placeholder="user@example.com"
              />
            </label>

            <label className="block text-sm font-medium">
              Password
              <input
                type="password"
                required
                minLength={8}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="mt-2 w-full rounded-lg border border-border bg-background px-4 py-3"
                placeholder="Minimum 8 characters"
              />
            </label>

            <label className="block text-sm font-medium">
              Role
              <select
                value={newUserRole}
                onChange={(event) =>
                  setNewUserRole(event.target.value as ManagedUserRole)
                }
                className="mt-2 w-full rounded-lg border border-border bg-background px-4 py-3"
              >
                <option value="student">Student</option>
                <option value="instructor">Instructor</option>
              </select>
            </label>

            <div className="md:col-span-2 lg:col-span-4">
              <button
                type="submit"
                disabled={
                  isCreating ||
                  !name.trim() ||
                  !email.trim() ||
                  password.length < 8
                }
                className="rounded-lg bg-[#49BBBD] px-6 py-3 font-semibold text-white hover:bg-[#3da9ab] disabled:opacity-50"
              >
                {isCreating ? "Creating user..." : "Create user"}
              </button>
            </div>
          </form>
        </section>

        {/* Search and filters */}
        <section className="mb-6 rounded-2xl border border-border bg-card p-5">
          <div className="grid gap-4 md:grid-cols-[1fr_220px]">
            <label className="block text-sm font-medium">
              Search users
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search by name or email..."
                className="mt-2 w-full rounded-lg border border-border bg-background px-4 py-3"
              />
            </label>

            <label className="block text-sm font-medium">
              Filter by role
              <select
                value={roleFilter}
                onChange={(event) =>
                  setRoleFilter(event.target.value as UserRole | "")
                }
                className="mt-2 w-full rounded-lg border border-border bg-background px-4 py-3"
              >
                <option value="">All roles</option>
                <option value="student">Students</option>
                <option value="instructor">Instructors</option>
                <option value="admin">Admins</option>
              </select>
            </label>
          </div>
        </section>

        {/* Users table */}
        <section className="overflow-hidden rounded-2xl border border-border bg-card">
          <div className="border-b border-border px-5 py-4">
            <h2 className="font-semibold">Registered users</h2>

            <p className="mt-1 text-sm text-muted-foreground">
              {users.length} users found
            </p>
          </div>

          {isPending ? (
            <p className="p-10 text-center text-muted-foreground">
              Loading users...
            </p>
          ) : isError ? (
            <div role="alert" className="p-10 text-center text-red-600">
              <p>Unable to load users.</p>

              <button
                type="button"
                onClick={() => refetch()}
                className="mt-3 font-semibold underline"
              >
                Try again
              </button>
            </div>
          ) : users.length === 0 ? (
            <p className="p-10 text-center text-muted-foreground">
              No users found.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[950px] text-left text-sm">
                <thead className="bg-muted/60 text-xs uppercase tracking-wide text-muted-foreground">
                  <tr>
                    <th className="px-5 py-3 font-semibold">User</th>
                    <th className="px-5 py-3 font-semibold">Role</th>
                    <th className="px-5 py-3 font-semibold">Status</th>
                    <th className="px-5 py-3 font-semibold">Joined</th>
                    <th className="px-5 py-3 font-semibold">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-border">
                  {users.map((user) => (
                    <tr key={user._id} className="hover:bg-muted/30">
                      <td className="px-5 py-4">
                        {editingUserId === user._id ? (
                          <div className="space-y-2">
                            <input
                              type="text"
                              required
                              minLength={2}
                              value={editingName}
                              onChange={(event) =>
                                setEditingName(event.target.value)
                              }
                              className="w-full rounded-lg border border-border bg-background px-3 py-2"
                              placeholder="Name"
                            />

                            <input
                              type="email"
                              required
                              value={editingEmail}
                              onChange={(event) =>
                                setEditingEmail(event.target.value)
                              }
                              className="w-full rounded-lg border border-border bg-background px-3 py-2"
                              placeholder="Email"
                            />
                          </div>
                        ) : (
                          <>
                            <p className="font-semibold text-[#2D3E50]">
                              {user.name}
                            </p>

                            <p className="mt-1 text-muted-foreground">
                              {user.email}
                            </p>
                          </>
                        )}
                      </td>

                      <td className="px-5 py-4">
                        {editingUserId === user._id ? (
                          <select
                            value={editingRole}
                            onChange={(event) =>
                              setEditingRole(
                                event.target.value as ManagedUserRole,
                              )
                            }
                            className="rounded-lg border border-border bg-background px-3 py-2"
                          >
                            <option value="student">Student</option>
                            <option value="instructor">Instructor</option>
                          </select>
                        ) : (
                          <span
                            className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize ${roleStyles[user.role]}`}
                          >
                            {user.role}
                          </span>
                        )}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                            user.isActive
                              ? "bg-green-50 text-green-700"
                              : "bg-red-50 text-red-700"
                          }`}
                        >
                          {user.isActive ? "Active" : "Inactive"}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-muted-foreground">
                        {user.createdAt
                          ? new Date(user.createdAt).toLocaleDateString()
                          : "—"}
                      </td>

                      <td className="px-5 py-4">
                        {user.role === "admin" ? (
                          <span className="text-xs text-muted-foreground">
                            Protected account
                          </span>
                        ) : editingUserId === user._id ? (
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={handleUpdate}
                              disabled={
                                isUpdating ||
                                !editingName.trim() ||
                                editingName.trim().length < 2 ||
                                !editingEmail.trim()
                              }
                              className="rounded-lg bg-[#49BBBD] px-3 py-2 text-xs font-semibold text-white disabled:opacity-50"
                            >
                              {isUpdating ? "Saving..." : "Save"}
                            </button>

                            <button
                              type="button"
                              onClick={cancelEditing}
                              disabled={isUpdating}
                              className="rounded-lg border border-border px-3 py-2 text-xs font-semibold"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => startEditing(user)}
                              disabled={isUpdating}
                              className="rounded-lg border border-border px-3 py-2 text-xs font-semibold hover:bg-muted disabled:opacity-50"
                            >
                              Edit
                            </button>

                            <button
                              type="button"
                              onClick={() => toggleUserStatus(user)}
                              disabled={isUpdating}
                              className={`rounded-lg border px-3 py-2 text-xs font-semibold disabled:opacity-50 ${
                                user.isActive
                                  ? "border-red-200 text-red-600 hover:bg-red-50"
                                  : "border-green-200 text-green-700 hover:bg-green-50"
                              }`}
                            >
                              {user.isActive ? "Deactivate" : "Activate"}
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <p className="mt-4 text-xs text-muted-foreground">
          Admin accounts are protected and cannot be edited or deactivated
          through this page. Deactivating a user prevents them from accessing
          protected endpoints and signing in.
        </p>
      </main>

      <Footer />
    </div>
  );
}
