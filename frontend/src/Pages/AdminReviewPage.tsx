import { useState } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

import Navbar from "../Component/layout/Navbar";
import Footer from "../Component/layout/Footer";

import { useCourses } from "../features/Courses/useCourses";
import { useApproveCourse } from "../features/Courses/useApproveCourse";
import { useRejectCourse } from "../features/Courses/useRejectCourse";
import { useUnpublishCourse } from "../features/Courses/useUnpublishCourse";
import { useUsers } from "../features/Users/useUsers";

import {
  findAll as findAllCoursesApi,
  type Course,
  type CourseStatus,
  type GetCoursesParams,
} from "../services/ApiCourses";

const PAGE_SIZE = 15;

type AdminCourseTab = "all" | CourseStatus;

const tabs: { value: AdminCourseTab; label: string }[] = [
  { value: "all", label: "All Courses" },
  { value: "pending_review", label: "Pending Reviews" },
  { value: "published", label: "Published" },
  { value: "rejected", label: "Rejected" },
  { value: "unpublished", label: "Unpublished" },
  { value: "draft", label: "Drafts" },
];

const statusStyles: Record<CourseStatus, string> = {
  draft: "bg-slate-100 text-slate-700",
  pending_review: "bg-amber-100 text-amber-800",
  published: "bg-emerald-100 text-emerald-800",
  rejected: "bg-rose-100 text-rose-800",
  unpublished: "bg-violet-100 text-violet-800",
};

const statusLabels: Record<CourseStatus, string> = {
  draft: "Draft",
  pending_review: "Pending Review",
  published: "Published",
  rejected: "Rejected",
  unpublished: "Unpublished",
};

function StatusBadge({ status }: { status: CourseStatus }) {
  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[status]}`}
    >
      {statusLabels[status]}
    </span>
  );
}

function EmptyState({ tab }: { tab: AdminCourseTab }) {
  const messages: Record<
    AdminCourseTab,
    { title: string; description: string }
  > = {
    all: {
      title: "No courses found",
      description: "There are currently no courses on the platform.",
    },
    pending_review: {
      title: "No courses waiting for review",
      description: "New instructor submissions will appear here.",
    },
    published: {
      title: "No published courses",
      description: "Approved courses will appear here.",
    },
    rejected: {
      title: "No rejected courses",
      description: "Rejected courses will appear here.",
    },
    unpublished: {
      title: "No unpublished courses",
      description: "Courses removed from publication will appear here.",
    },
    draft: {
      title: "No draft courses",
      description: "Instructor drafts will appear here.",
    },
  };

  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
      <h2 className="text-lg font-bold text-slate-800">
        {messages[tab].title}
      </h2>
      <p className="mt-2 text-sm text-slate-500">{messages[tab].description}</p>
    </div>
  );
}

function CourseCard({
  course,
  instructorName,
  instructorEmail,
  rejectionReason,
  onRejectionReasonChange,
  onApprove,
  onReject,
  onUnpublish,
  approving,
  rejecting,
  unpublishing,
}: {
  course: Course;
  instructorName: string;
  instructorEmail: string;
  rejectionReason: string;
  onRejectionReasonChange: (value: string) => void;
  onApprove: () => void;
  onReject: () => void;
  onUnpublish: () => void;
  approving: boolean;
  rejecting: boolean;
  unpublishing: boolean;
}) {
  const isPendingReview = course.status === "pending_review";
  const isPublished = course.status === "published";

  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="grid gap-5 p-5 md:grid-cols-[220px_minmax(0,1fr)] md:p-6">
        {/* Course thumbnail */}
        <div className="aspect-video overflow-hidden rounded-xl bg-slate-100">
          {course.thumbnail ? (
            <img
              src={course.thumbnail}
              alt={course.title}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="grid h-full place-items-center text-sm text-slate-400">
              No thumbnail
            </div>
          )}
        </div>

        {/* Course information */}
        <div className="min-w-0">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <h2 className="text-xl font-bold text-slate-900">{course.title}</h2>

            <StatusBadge status={course.status} />
          </div>

          <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">
            {course.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-500">
            <span className="capitalize">Level: {course.level}</span>

            <span>
              Price:{" "}
              {course.price === 0
                ? "Free"
                : `EGP ${course.price.toLocaleString("en-EG")}`}
            </span>
          </div>

          <div className="mt-3 text-sm text-slate-600">
            <span className="font-semibold text-slate-800">Instructor: </span>
            {instructorName}
            {instructorEmail && (
              <span className="ml-1 text-xs text-slate-400">
                ({instructorEmail})
              </span>
            )}
          </div>

          <Link
            to={`/courses/${course.slug}`}
            className="mt-4 inline-flex text-sm font-semibold text-teal-700 hover:text-teal-800"
          >
            View course details →
          </Link>
        </div>
      </div>

      {/* Additional course information */}
      <div className="grid gap-5 border-t border-slate-100 px-5 py-5 md:grid-cols-2 md:px-6">
        <div>
          <h3 className="mb-2 text-sm font-semibold text-slate-800">
            Learning Outcomes
          </h3>

          {course.learningOutcomes?.length ? (
            <ul className="list-disc space-y-1 pl-5 text-sm text-slate-600">
              {course.learningOutcomes.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-slate-400">
              No learning outcomes provided.
            </p>
          )}
        </div>

        <div>
          <h3 className="mb-2 text-sm font-semibold text-slate-800">
            Requirements
          </h3>

          {course.requirements?.length ? (
            <ul className="list-disc space-y-1 pl-5 text-sm text-slate-600">
              {course.requirements.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-slate-400">No requirements provided.</p>
          )}
        </div>
      </div>

      {/* Rejection reason */}
      {course.status === "rejected" && course.rejectionReason && (
        <div className="border-t border-rose-100 bg-rose-50 px-5 py-4 md:px-6">
          <h3 className="text-sm font-semibold text-rose-800">
            Rejection Reason
          </h3>
          <p className="mt-1 text-sm leading-6 text-rose-700">
            {course.rejectionReason}
          </p>
        </div>
      )}

      {/* Admin actions */}
      {isPendingReview && (
        <div className="border-t border-slate-100 px-5 py-5 md:px-6">
          <label className="block text-sm font-semibold text-slate-800">
            Rejection reason
            <textarea
              maxLength={500}
              rows={3}
              value={rejectionReason}
              onChange={(event) => onRejectionReasonChange(event.target.value)}
              placeholder="Explain what the instructor needs to improve..."
              className="mt-2 w-full rounded-xl border border-slate-200 bg-white p-3 text-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
            />
            <span className="mt-1 block text-right text-xs font-normal text-slate-400">
              {rejectionReason.length}/500
            </span>
          </label>

          <div className="mt-4 flex flex-wrap justify-end gap-3">
            <button
              type="button"
              disabled={approving || rejecting || !rejectionReason.trim()}
              onClick={onReject}
              className="rounded-xl border border-rose-200 px-5 py-2.5 text-sm font-semibold text-rose-600 transition hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {rejecting ? "Rejecting..." : "Reject Course"}
            </button>

            <button
              type="button"
              disabled={approving || rejecting}
              onClick={onApprove}
              className="rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {approving ? "Approving..." : "Approve & Publish"}
            </button>
          </div>
        </div>
      )}

      {isPublished && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-5 py-4 md:px-6">
          <p className="text-xs text-slate-500">
            This course is currently visible to students.
          </p>

          <button
            type="button"
            disabled={unpublishing}
            onClick={onUnpublish}
            className="rounded-xl border border-rose-200 px-5 py-2.5 text-sm font-semibold text-rose-600 transition hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {unpublishing ? "Unpublishing..." : "Unpublish Course"}
          </button>
        </div>
      )}
    </article>
  );
}

export default function AdminReviewPage() {
  const [activeTab, setActiveTab] = useState<AdminCourseTab>("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [reasons, setReasons] = useState<Record<string, string>>({});

  const courseParams: GetCoursesParams = {
    pageNumber: currentPage,
    coursePerPage: PAGE_SIZE,
    ...(activeTab !== "all" ? { status: activeTab } : {}),
  };

  const {
    data: courses = [],
    isPending,
    isError,
    refetch,
  } = useCourses(courseParams);

  const nextPageQuery = useQuery({
    queryKey: [
      "courses",
      "admin-management-next-page-check",
      activeTab,
      currentPage,
    ],
    queryFn: () =>
      findAllCoursesApi({
        ...courseParams,
        pageNumber: currentPage + 1,
      }),
    enabled: !isPending && !isError && courses.length === PAGE_SIZE,
  });

  const hasNextPage = (nextPageQuery.data?.length ?? 0) > 0;

  const { approve, isPending: approving } = useApproveCourse();
  const { reject, isPending: rejecting } = useRejectCourse();
  const { unpublish, isPending: unpublishing } = useUnpublishCourse();

  const { data: users = [] } = useUsers();

  const handleTabChange = (tab: AdminCourseTab) => {
    setActiveTab(tab);
    setCurrentPage(1);
    setReasons({});
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    setReasons({});
  };

  const handleApprove = (course: Course) => {
    approve(course._id, {
      onSuccess: () => {
        if (
          activeTab === "pending_review" &&
          courses.length === 1 &&
          currentPage > 1
        ) {
          setCurrentPage((page) => page - 1);
        }
      },
    });
  };

  const handleReject = (course: Course) => {
    const reason = (reasons[course._id] ?? "").trim();

    if (!reason) return;

    reject(
      { id: course._id, reason },
      {
        onSuccess: () => {
          setReasons((current) => {
            const updated = { ...current };
            delete updated[course._id];
            return updated;
          });

          if (
            activeTab === "pending_review" &&
            courses.length === 1 &&
            currentPage > 1
          ) {
            setCurrentPage((page) => page - 1);
          }
        },
      },
    );
  };

  const handleUnpublish = (course: Course) => {
    const confirmed = window.confirm(
      `Are you sure you want to unpublish "${course.title}"?`,
    );

    if (!confirmed) return;

    unpublish(course._id, {
      onSuccess: () => {
        if (
          activeTab === "published" &&
          courses.length === 1 &&
          currentPage > 1
        ) {
          setCurrentPage((page) => page - 1);
        }
      },
    });
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Navbar />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        {/* Page heading */}
        <div className="mb-8">
          <p className="text-sm font-semibold text-teal-700">Administration</p>

          <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Course Management
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
            Monitor all platform courses, review instructor submissions, and
            manage publication status.
          </p>
        </div>

        {/* Course status tabs */}
        <div className="mb-6 overflow-x-auto">
          <div
            className="flex min-w-max gap-2 rounded-2xl border border-slate-200 bg-white p-2"
            role="tablist"
            aria-label="Filter courses by status"
          >
            {tabs.map((tab) => {
              const isActive = activeTab === tab.value;

              return (
                <button
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleTabChange(tab.value)}
                  className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                    isActive
                      ? "bg-teal-600 text-white shadow-sm"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Results heading */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              {tabs.find((tab) => tab.value === activeTab)?.label}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {isPending
                ? "Loading courses..."
                : `${courses.length} course${courses.length === 1 ? "" : "s"} on this page`}
            </p>
          </div>

          <button
            type="button"
            onClick={() => refetch()}
            disabled={isPending}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 disabled:opacity-50"
          >
            Refresh
          </button>
        </div>

        {/* Loading state */}
        {isPending && (
          <div className="space-y-5">
            {Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className="h-64 animate-pulse rounded-2xl border border-slate-200 bg-white"
              />
            ))}
          </div>
        )}

        {/* Error state */}
        {!isPending && isError && (
          <div
            role="alert"
            className="rounded-2xl border border-rose-200 bg-white p-8 text-center"
          >
            <h2 className="text-lg font-bold text-slate-900">
              Unable to load courses
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Please check your admin session and try again.
            </p>

            <button
              type="button"
              onClick={() => refetch()}
              className="mt-5 rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-700"
            >
              Try again
            </button>
          </div>
        )}

        {/* Empty state */}
        {!isPending && !isError && courses.length === 0 && (
          <EmptyState tab={activeTab} />
        )}

        {/* Course list */}
        {!isPending && !isError && courses.length > 0 && (
          <div className="space-y-5">
            {courses.map((course) => {
              const instructor = users.find(
                (user) => user._id === course.instructor,
              );

              return (
                <CourseCard
                  key={course._id}
                  course={course}
                  instructorName={
                    instructor?.name ?? "Account details unavailable"
                  }
                  instructorEmail={instructor?.email ?? ""}
                  rejectionReason={reasons[course._id] ?? ""}
                  onRejectionReasonChange={(value) =>
                    setReasons((current) => ({
                      ...current,
                      [course._id]: value,
                    }))
                  }
                  onApprove={() => handleApprove(course)}
                  onReject={() => handleReject(course)}
                  onUnpublish={() => handleUnpublish(course)}
                  approving={approving}
                  rejecting={rejecting}
                  unpublishing={unpublishing}
                />
              );
            })}
          </div>
        )}

        {/* Pagination */}
        {!isPending && !isError && courses.length > 0 && (
          <nav
            aria-label="Course management pages"
            className="mt-8 flex flex-wrap items-center justify-center gap-4"
          >
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => handlePageChange(currentPage - 1)}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>

            <span className="text-sm font-medium text-slate-600">
              Page {currentPage}
            </span>

            <button
              type="button"
              disabled={!hasNextPage || nextPageQuery.isPending}
              onClick={() => handlePageChange(currentPage + 1)}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </nav>
        )}
      </main>

      <Footer />
    </div>
  );
}
