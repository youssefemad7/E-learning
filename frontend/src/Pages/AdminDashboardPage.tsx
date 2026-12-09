import { Link } from "react-router-dom";
import {
  Activity,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  CircleDollarSign,
  FolderKanban,
  GraduationCap,
  LayoutDashboard,
  RefreshCw,
  ShieldCheck,
  Users,
  Wallet,
} from "lucide-react";

import Navbar from "../Component/layout/Navbar";
import Footer from "../Component/layout/Footer";
import { useAdmin } from "../features/Admin/useAdmin";

const formatNumber = (value: number) =>
  new Intl.NumberFormat("en-US").format(value);

const formatCurrency = (value: number, currency: string) =>
  new Intl.NumberFormat("en-EG", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);

const roleDetails = [
  { key: "student", label: "Students", color: "#0ea5e9" },
  { key: "instructor", label: "Instructors", color: "#8b5cf6" },
  { key: "admin", label: "Admins", color: "#f59e0b" },
] as const;

const courseStatuses = [
  { key: "published", label: "Published", color: "bg-emerald-500" },
  { key: "pending_review", label: "Pending review", color: "bg-amber-500" },
  { key: "draft", label: "Draft", color: "bg-slate-400" },
  { key: "rejected", label: "Rejected", color: "bg-rose-500" },
  { key: "unpublished", label: "Unpublished", color: "bg-violet-500" },
] as const;

function StatCard({
  title,
  value,
  description,
  icon: Icon,
  iconColor,
  iconBackground,
}: {
  title: string;
  value: number;
  description: string;
  icon: typeof Users;
  iconColor: string;
  iconBackground: string;
}) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
            {formatNumber(value)}
          </p>
          <p className="mt-2 text-xs text-slate-500">{description}</p>
        </div>

        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${iconBackground}`}
        >
          <Icon size={21} className={iconColor} />
        </div>
      </div>
    </article>
  );
}

export default function AdminDashboardPage() {
  const { data, isPending, isError, refetch, isFetching } = useAdmin();

  const usersTotal = data?.users.total ?? 0;
  const coursesTotal = data?.courses.total ?? 0;

  const roleData = roleDetails.map((role) => ({
    ...role,
    value: data?.users.byRole[role.key] ?? 0,
  }));

  const roleGradient =
    usersTotal > 0
      ? `conic-gradient(${roleData
          .map((role, index) => {
            const previousTotal = roleData
              .slice(0, index)
              .reduce((sum, item) => sum + item.value, 0);

            const start = (previousTotal / usersTotal) * 100;
            const end = ((previousTotal + role.value) / usersTotal) * 100;

            return `${role.color} ${start}% ${end}%`;
          })
          .join(", ")})`
      : "conic-gradient(#e2e8f0 0% 100%)";

  const quickLinks = [
    {
      title: "Manage users",
      description: "View registered accounts and their roles",
      path: "/admin/users",
      icon: Users,
    },
    {
      title: "Manage categories",
      description: "Create, update, and organize categories",
      path: "/admin/categories",
      icon: FolderKanban,
    },
    {
      title: "Manage Courses",
      description: "Manage, review, and moderate all courses",
      path: "/admin/reviews",
      icon: ShieldCheck,
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Navbar />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        {/* Page heading */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-teal-700">
              <LayoutDashboard size={17} />
              Administration
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Dashboard Overview
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
              Monitor your learning platform, track activity, and manage
              everything from one place.
            </p>
          </div>

          <button
            type="button"
            onClick={() => refetch()}
            disabled={isFetching}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <RefreshCw size={16} className={isFetching ? "animate-spin" : ""} />
            {isFetching ? "Refreshing..." : "Refresh data"}
          </button>
        </div>

        {isPending ? (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="h-36 animate-pulse rounded-2xl border border-slate-200 bg-white"
              />
            ))}
          </div>
        ) : isError || !data ? (
          <section
            role="alert"
            className="rounded-2xl border border-rose-200 bg-white p-8 text-center"
          >
            <Activity className="mx-auto text-rose-500" size={30} />
            <h2 className="mt-3 text-lg font-bold text-slate-900">
              Unable to load dashboard
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Please check your admin session and try again.
            </p>
            <button
              type="button"
              onClick={() => refetch()}
              className="mt-5 rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-700"
            >
              Try again
            </button>
          </section>
        ) : (
          <>
            {/* Main statistics */}
            <section
              aria-label="Platform statistics"
              className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
            >
              <StatCard
                title="Total users"
                value={data.users.total}
                description={`${data.users.byRole.student} students · ${data.users.byRole.instructor} instructors`}
                icon={Users}
                iconColor="text-sky-600"
                iconBackground="bg-sky-50"
              />

              <StatCard
                title="Total courses"
                value={data.courses.total}
                description={`${data.courses.byStatus.published} published courses`}
                icon={BookOpen}
                iconColor="text-violet-600"
                iconBackground="bg-violet-50"
              />

              <StatCard
                title="Categories"
                value={data.categories.total}
                description="Available learning categories"
                icon={FolderKanban}
                iconColor="text-amber-600"
                iconBackground="bg-amber-50"
              />

              <StatCard
                title="Active enrollments"
                value={data.enrollments.active}
                description="Currently active student enrollments"
                icon={GraduationCap}
                iconColor="text-emerald-600"
                iconBackground="bg-emerald-50"
              />
            </section>

            {/* Revenue section */}
            <section className="mt-6 overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-teal-900 p-6 text-white shadow-sm sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-6">
                <div>
                  <div className="flex items-center gap-2 text-sm font-medium text-teal-200">
                    <Wallet size={18} />
                    Payment overview
                  </div>

                  <p className="mt-4 text-sm text-slate-300">
                    Successful payment revenue
                  </p>

                  <p className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">
                    {formatCurrency(
                      data.payments.successfulTotal,
                      data.payments.currency,
                    )}
                  </p>

                  <p className="mt-3 text-sm text-slate-300">
                    Based on successful payments only
                  </p>
                </div>

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10">
                  <CircleDollarSign size={34} className="text-teal-300" />
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/15 pt-5">
                <div>
                  <p className="text-xs text-slate-300">
                    Successful transactions
                  </p>
                  <p className="mt-1 text-xl font-bold">
                    {formatNumber(data.payments.successfulCount)}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-300">Currency</p>
                  <p className="mt-1 text-xl font-bold">
                    {data.payments.currency}
                  </p>
                </div>

                <div className="flex items-center gap-2 text-xs text-teal-200">
                  <CheckCircle2 size={15} />
                  Verified successful payments
                </div>
              </div>
            </section>

            {/* Charts */}
            <section className="mt-8 grid gap-6 lg:grid-cols-2">
              {/* Users distribution */}
              <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    User distribution
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Accounts grouped by their roles
                  </p>
                </div>

                <div className="mt-7 flex flex-col items-center gap-8 sm:flex-row sm:justify-around">
                  <div
                    className="relative flex h-44 w-44 shrink-0 items-center justify-center rounded-full"
                    style={{ background: roleGradient }}
                    role="img"
                    aria-label="User distribution chart"
                  >
                    <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full bg-white">
                      <span className="text-2xl font-bold text-slate-900">
                        {formatNumber(usersTotal)}
                      </span>
                      <span className="text-xs text-slate-500">
                        Total users
                      </span>
                    </div>
                  </div>

                  <div className="w-full space-y-4 sm:max-w-48">
                    {roleData.map((role) => {
                      const percentage =
                        usersTotal > 0
                          ? Math.round((role.value / usersTotal) * 100)
                          : 0;

                      return (
                        <div
                          key={role.key}
                          className="flex items-center justify-between gap-3"
                        >
                          <div className="flex items-center gap-2">
                            <span
                              className="h-3 w-3 rounded-full"
                              style={{ backgroundColor: role.color }}
                            />
                            <span className="text-sm text-slate-600">
                              {role.label}
                            </span>
                          </div>

                          <div className="text-right">
                            <span className="text-sm font-bold text-slate-900">
                              {role.value}
                            </span>
                            <span className="ml-2 text-xs text-slate-400">
                              {percentage}%
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </article>

              {/* Course status distribution */}
              <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Course overview
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Courses grouped by their current status
                  </p>
                </div>

                <div className="mt-7 space-y-5">
                  {courseStatuses.map((status) => {
                    const value = data.courses.byStatus[status.key];
                    const percentage =
                      coursesTotal > 0 ? (value / coursesTotal) * 100 : 0;

                    return (
                      <div key={status.key}>
                        <div className="mb-2 flex items-center justify-between gap-3">
                          <span className="text-sm font-medium text-slate-600">
                            {status.label}
                          </span>
                          <span className="text-sm font-bold text-slate-900">
                            {value}
                          </span>
                        </div>

                        <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${status.color}`}
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="text-sm text-slate-500">Total courses</span>
                  <span className="text-lg font-bold text-slate-900">
                    {formatNumber(coursesTotal)}
                  </span>
                </div>
              </article>
            </section>

            {/* Quick actions */}
            <section className="mt-8">
              <div className="mb-4">
                <h2 className="text-lg font-bold text-slate-900">
                  Quick management
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Jump directly to the main administration sections.
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {quickLinks.map((item) => {
                  const Icon = item.icon;

                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      className="group flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-teal-200 hover:shadow-md"
                    >
                      <div className="flex min-w-0 items-center gap-4">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                          <Icon size={21} />
                        </div>

                        <div className="min-w-0">
                          <h3 className="font-bold text-slate-900">
                            {item.title}
                          </h3>
                          <p className="mt-1 text-xs leading-5 text-slate-500">
                            {item.description}
                          </p>
                        </div>
                      </div>

                      <ArrowRight
                        size={18}
                        className="shrink-0 text-slate-400 transition group-hover:translate-x-1 group-hover:text-teal-600"
                      />
                    </Link>
                  );
                })}
              </div>
            </section>
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}
