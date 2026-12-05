import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Navbar from "../Component/layout/Navbar";
import Footer from "../Component/layout/Footer";
import { useCourses } from "../features/Courses/useCourses";
import { useApproveCourse } from "../features/Courses/useApproveCourse";
import { useRejectCourse } from "../features/Courses/useRejectCourse";
import { useUsers } from "../features/Users/useUsers";
import {
  findAll as findAllCoursesApi,
  type GetCoursesParams,
} from "../services/ApiCourses";

const PAGE_SIZE = 50;

export default function AdminReviewPage() {
  const [currentPage, setCurrentPage] = useState(1);

  const courseParams: GetCoursesParams = {
    status: "pending_review",
    pageNumber: currentPage,
    coursePerPage: PAGE_SIZE,
  };

  const {
    data: courses = [],
    isPending,
    isError,
  } = useCourses(courseParams);

  const nextPageQuery = useQuery({
    queryKey: ["courses", "admin-review-next-page-check", currentPage],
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
  const { data: users = [] } = useUsers();
  const [reasons, setReasons] = useState<Record<string, string>>({});

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1 py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-[#159b9d]">Administration</p>
          <h1 className="text-3xl font-bold text-[#2D3E50] mt-1">
            Course review queue
          </h1>
          <p className="text-muted-foreground mt-2 mb-8">
            Review instructor submissions before they become visible to
            students.
          </p>
          {isPending && <p>Loading submissions...</p>}
          {isError && (
            <p className="text-red-600">Unable to load review queue.</p>
          )}
          {!isPending && !isError && courses.length === 0 && (
            <div className="rounded-2xl border border-dashed border-border p-12 text-center">
              <h2 className="font-semibold text-lg">
                No courses waiting for review
              </h2>
              <p className="text-muted-foreground mt-2">
                New instructor submissions will appear here.
              </p>
            </div>
          )}
          <div className="space-y-5">
            {courses.map((course) => {
              const instructor = users.find(
                (user) => user._id === course.instructor,
              );
              return (
                <article
                  key={course._id}
                  className="rounded-2xl border border-border bg-card p-6"
                >
                  <div className="grid md:grid-cols-[220px_1fr] gap-6">
                    <div className="aspect-video bg-muted rounded-xl overflow-hidden">
                      {course.thumbnail && (
                        <img
                          src={course.thumbnail}
                          alt={course.title}
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>
                    <div>
                      <div className="flex flex-wrap justify-between gap-3">
                        <h2 className="text-xl font-bold">{course.title}</h2>
                        <span className="text-xs rounded-full bg-amber-100 text-amber-800 px-3 py-1 h-fit">
                          Pending review
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mt-2">
                        {course.description}
                      </p>
                      <div className="flex flex-wrap gap-4 text-xs text-muted-foreground mt-4">
                        <span className="capitalize">
                          Level: {course.level}
                        </span>
                        <span>
                          Price:{" "}
                          {course.price === 0 ? "Free" : `EGP ${course.price}`}
                        </span>
                        <span>
                          Instructor:{" "}
                          {instructor
                            ? `${instructor.name} (${instructor.email})`
                            : "Account details unavailable"}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-5 mt-6">
                    <div>
                      <h3 className="font-semibold text-sm mb-2">
                        Learning outcomes
                      </h3>
                      <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-1">
                        {course.learningOutcomes?.map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm mb-2">
                        Requirements
                      </h3>
                      <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-1">
                        {course.requirements?.map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="mt-6 border-t border-border pt-5">
                    <label className="block text-sm font-medium">
                      Rejection reason (required to reject)
                      <textarea
                        maxLength={500}
                        rows={2}
                        value={reasons[course._id] ?? ""}
                        onChange={(event) =>
                          setReasons((current) => ({
                            ...current,
                            [course._id]: event.target.value,
                          }))
                        }
                        placeholder="Explain what the instructor needs to improve..."
                        className="mt-2 w-full rounded-lg border border-border bg-background p-3"
                      />
                    </label>
                    <div className="flex flex-wrap justify-end gap-3 mt-4">
                      <button
                        disabled={
                          approving ||
                          rejecting ||
                          !(reasons[course._id] ?? "").trim()
                        }
                        onClick={() =>
                          reject(
                            {
                              id: course._id,
                              reason: reasons[course._id].trim(),
                            },
                            {
                              onSuccess: () => {
                                if (courses.length === 1 && currentPage > 1) {
                                  setCurrentPage((page) => page - 1);
                                }
                              },
                            },
                          )
                        }
                        className="rounded-lg border border-red-200 text-red-600 px-5 py-2.5 font-semibold disabled:opacity-40"
                      >
                        Reject course
                      </button>
                      <button
                        disabled={approving || rejecting}
                        onClick={() =>
                          approve(course._id, {
                            onSuccess: () => {
                              if (courses.length === 1 && currentPage > 1) {
                                setCurrentPage((page) => page - 1);
                              }
                            },
                          })
                        }
                        className="rounded-lg bg-[#49BBBD] text-white px-5 py-2.5 font-semibold disabled:opacity-50"
                      >
                        Approve & publish
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {!isPending && !isError && courses.length > 0 && (
            <nav
              aria-label="Admin review pages"
              className="mt-8 flex flex-wrap items-center justify-center gap-4"
            >
              <button
                type="button"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((page) => page - 1)}
                className="rounded-lg border border-border px-4 py-2 text-sm disabled:opacity-40"
              >
                Previous
              </button>

              <span className="text-sm font-medium text-muted-foreground">
                Page {currentPage}
              </span>

              <button
                type="button"
                disabled={!hasNextPage || nextPageQuery.isPending}
                onClick={() => setCurrentPage((page) => page + 1)}
                className="rounded-lg border border-border px-4 py-2 text-sm disabled:opacity-40"
              >
                Next
              </button>
            </nav>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
