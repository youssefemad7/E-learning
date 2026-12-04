import { Link } from "react-router-dom";
import Navbar from "../Component/layout/Navbar";
import Footer from "../Component/layout/Footer";
import { useMyCourses } from "../features/enrollments/useMyCourses";
import { useMyCoursesProgress } from "../features/Progress/useMyCoursesProgress";

export default function MyLearning() {
  const {
    data: enrollments = [],
    isPending: enrollmentsPending,
    isError: enrollmentsError,
    refetch: refetchEnrollments,
  } = useMyCourses();

  const {
    data: coursesProgress = [],
    isPending: progressPending,
    isError: progressError,
    refetch: refetchProgress,
  } = useMyCoursesProgress();

  const isPending = enrollmentsPending || progressPending;
  const isError = enrollmentsError || progressError;

  // Index progress by course ID so it can be matched to each enrollment.
  const progressByCourseId = new Map(
    coursesProgress.map((item) => [item.course._id, item] as const),
  );

  const handleRetry = () => {
    void refetchEnrollments();
    void refetchProgress();
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />

      <main className="flex-1">
        <section className="bg-[#2D3E50] px-4 py-12 text-white sm:px-6 lg:px-8 lg:py-16">
          <div className="mx-auto max-w-7xl">
            <p className="text-sm font-semibold text-[#49BBBD]">
              YOUR LEARNING SPACE
            </p>
            <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
              My Learning
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-white/75 sm:text-base">
              Pick up where you left off and keep making progress toward your
              learning goals.
            </p>
          </div>
        </section>

        <section className="px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <div className="mx-auto max-w-7xl">
            <div className="mb-7">
              <h2 className="text-2xl font-bold text-[#2D3E50]">
                Enrolled courses
              </h2>
              {!isPending && !isError && (
                <p className="mt-1 text-sm text-muted-foreground">
                  {enrollments.length} {enrollments.length === 1 ? "course" : "courses"}
                  {" "}in your learning list
                </p>
              )}
            </div>

            {isPending && (
              <div
                role="status"
                className="rounded-2xl border border-border bg-card px-6 py-16 text-center text-muted-foreground"
              >
                Loading your courses...
              </div>
            )}

            {isError && (
              <div
                role="alert"
                className="rounded-2xl border border-red-200 bg-red-50 px-6 py-12 text-center"
              >
                <h3 className="font-semibold text-red-700">
                  We couldn't load your learning list.
                </h3>
                <p className="mt-2 text-sm text-red-600">
                  Please check your connection and try again.
                </p>
                <button
                  type="button"
                  onClick={handleRetry}
                  className="mt-5 rounded-lg bg-[#2D3E50] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1f2d3b]"
                >
                  Try again
                </button>
              </div>
            )}

            {!isPending && !isError && enrollments.length === 0 && (
              <div className="rounded-2xl border border-dashed border-border px-6 py-16 text-center">
                <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#49BBBD]/10 text-2xl text-[#159b9d]">
                  <span aria-hidden="true">▱</span>
                </div>
                <h3 className="mt-4 text-xl font-bold text-[#2D3E50]">
                  Your learning list is empty
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
                  Once you enroll in a course, it will appear here so you can
                  continue learning whenever you're ready.
                </p>
                <Link
                  to="/courses"
                  className="mt-6 inline-flex rounded-lg bg-[#49BBBD] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#3da9ab]"
                >
                  Explore courses
                </Link>
              </div>
            )}

            {!isPending && !isError && enrollments.length > 0 && (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                {enrollments.map((enrollment) => {
                  const course = enrollment.course;
                  const progress = progressByCourseId.get(course._id);
                  const completedLessons = progress?.completedLessons ?? 0;
                  const totalLessons = progress?.totalLessons ?? 0;
                  const progressPercentage = Math.min(
                    100,
                    Math.max(0, progress?.progressPercentage ?? 0),
                  );

                  return (
                    <article
                      key={enrollment._id}
                      className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                    >
                      <div className="h-48 overflow-hidden bg-muted">
                        {course.thumbnail ? (
                          <img
                            src={course.thumbnail}
                            alt={course.title}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="grid h-full place-items-center text-sm text-muted-foreground">
                            Course preview
                          </div>
                        )}
                      </div>

                      <div className="p-5">
                        <div className="mb-3 flex items-center justify-between gap-3">
                          <span className="rounded-full bg-[#49BBBD]/10 px-3 py-1 text-xs font-semibold capitalize text-[#159b9d]">
                            {course.level}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {completedLessons} / {totalLessons} lessons
                          </span>
                        </div>

                        <h3 className="line-clamp-2 min-h-14 text-lg font-bold text-[#2D3E50]">
                          {course.title}
                        </h3>

                        <div className="mt-5">
                          <div className="mb-2 flex items-center justify-between text-sm">
                            <span className="font-medium text-slate-600">
                              Your progress
                            </span>
                            <span className="font-bold text-[#159b9d]">
                              {progressPercentage}%
                            </span>
                          </div>
                          <div
                            className="h-2.5 overflow-hidden rounded-full bg-slate-100"
                            role="progressbar"
                            aria-label={`Progress in ${course.title}`}
                            aria-valuemin={0}
                            aria-valuemax={100}
                            aria-valuenow={progressPercentage}
                          >
                            <div
                              className="h-full rounded-full bg-[#49BBBD] transition-all"
                              style={{ width: `${progressPercentage}%` }}
                            />
                          </div>
                        </div>

                        <Link
                          to={`/learn/${course._id}`}
                          className="mt-6 inline-flex w-full items-center justify-center rounded-lg bg-[#49BBBD] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#3da9ab]"
                        >
                          Continue Learning
                          <span className="ml-2" aria-hidden="true">→</span>
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
