import { Link, useNavigate, useParams } from "react-router-dom";
import Navbar from "../Component/layout/Navbar";
import Footer from "../Component/layout/Footer";
import { useCourseBySlug } from "../features/Courses/useCourseBySlug";
import { useCourseLessons } from "../features/Lessons/useCourseLessons";
import { useCheckEnrollment } from "../features/enrollments/useCheckEnrollment";
import { useEnroll } from "../features/enrollments/useEnroll";
import { useRestoreSession } from "../features/Auth/useRestoreSession";

export default function CourseDetailPage() {
  const { slug = "" } = useParams();
  const navigate = useNavigate();
  const { user } = useRestoreSession();
  const { data: course, isPending, isError } = useCourseBySlug(slug);
  const {
    data: curriculum,
    isPending: curriculumPending,
    isError: curriculumError,
  } = useCourseLessons(course?._id ?? "");
  const {
    data: isEnrolled,
    isPending: checkingEnrollment,
    isError: enrollmentError,
  } = useCheckEnrollment(user?.role === "student" ? (course?._id ?? "") : "");
  const { enroll, isPending: enrolling } = useEnroll();

  if (isPending)
    return (
      <div className="min-h-screen grid place-items-center">
        Loading course...
      </div>
    );
  if (isError || !course)
    return (
      <div className="min-h-screen grid place-items-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">Course could not be loaded.</p>
          <Link to="/courses" className="text-[#159b9d] font-semibold">
            Back to courses
          </Link>
        </div>
      </div>
    );

  const handlePrimaryAction = () => {
    if (isEnrolled) {
      navigate(`/learn/${course._id}`);
    } else if (course.price === 0) {
      enroll(course._id, { onSuccess: () => navigate(`/learn/${course._id}`) });
    } else {
      navigate(`/checkout/${course._id}`);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        <section className="bg-[#2D3E50] text-white py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Link
              to="/courses"
              className="text-sm text-white/70 hover:text-white"
            >
              ← All courses
            </Link>
            <div className="max-w-3xl mt-8">
              <span className="inline-flex rounded-full bg-white/15 px-3 py-1 text-xs capitalize">
                {course.level}
              </span>
              <h1 className="text-3xl lg:text-5xl font-bold mt-4">
                {course.title}
              </h1>
              <p className="text-white/80 mt-5 leading-7">
                {course.description}
              </p>
              <p className="text-sm text-white/70 mt-5">
                Instructor-led course
              </p>
            </div>
          </div>
        </section>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-10">
          <div className="space-y-10">
            <section>
              <h2 className="text-2xl font-bold text-[#2D3E50] mb-4">
                What you'll learn
              </h2>
              {course.learningOutcomes?.length ? (
                <ul className="grid sm:grid-cols-2 gap-3">
                  {course.learningOutcomes.map((item, index) => (
                    <li
                      key={index}
                      className="flex gap-2 text-sm text-muted-foreground"
                    >
                      <span className="text-[#159b9d]">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-muted-foreground">
                  Learning outcomes will be added by the instructor.
                </p>
              )}
            </section>
            <section>
              <h2 className="text-2xl font-bold text-[#2D3E50] mb-4">
                Requirements
              </h2>
              {course.requirements?.length ? (
                <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                  {course.requirements.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-muted-foreground">
                  No prerequisites specified.
                </p>
              )}
            </section>
            <section>
              <h2 className="text-2xl font-bold text-[#2D3E50] mb-4">
                Course curriculum
              </h2>
              {curriculumPending ? (
                <p className="text-muted-foreground">Loading curriculum...</p>
              ) : curriculumError ? (
                <p role="alert" className="text-red-600">
                  Unable to load the course curriculum. Please refresh and try
                  again.
                </p>
              ) : curriculum?.sections?.length ? (
                <div className="space-y-3">
                  {curriculum.sections.map((section) => (
                    <div
                      key={section.name}
                      className="border border-border rounded-xl p-5"
                    >
                      <div className="flex justify-between gap-3 mb-3">
                        <h3 className="font-semibold">{section.name}</h3>
                        <span className="text-xs text-muted-foreground">
                          {section.lessons.length} lessons
                        </span>
                      </div>
                      <div className="space-y-2">
                        {section.lessons.map((lesson) => (
                          <div
                            key={lesson.id}
                            className="flex items-center justify-between text-sm py-2 border-t border-border"
                          >
                            <span>{lesson.title}</span>
                            <span className="text-xs text-muted-foreground">
                              {lesson.isPreview ? "Free preview" : "Lesson"} ·{" "}
                              {lesson.duration} min
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground">
                  Curriculum is not available yet.
                </p>
              )}
            </section>
          </div>
          <aside className="lg:sticky lg:top-6 h-fit rounded-2xl border border-border bg-card p-6 shadow-sm">
            <div className="aspect-video rounded-xl overflow-hidden bg-muted mb-5">
              {course.thumbnail ? (
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="h-full grid place-items-center text-muted-foreground">
                  Course preview
                </div>
              )}
            </div>
            <p className="text-3xl font-bold text-[#2D3E50]">
              {course.price === 0
                ? "Free"
                : `EGP ${course.price.toLocaleString("en-EG")}`}
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              One-time course access
            </p>
            {user?.role === "student" ? (
              <>
                <button
                  disabled={checkingEnrollment || enrollmentError || enrolling}
                  onClick={handlePrimaryAction}
                  className="w-full mt-6 rounded-xl bg-[#49BBBD] hover:bg-[#3da9ab] disabled:opacity-60 text-white font-semibold py-3"
                >
                  {enrollmentError
                    ? "Unable to verify enrollment"
                    : checkingEnrollment || enrolling
                      ? "Please wait..."
                      : isEnrolled
                        ? "Continue learning"
                        : course.price === 0
                          ? "Enroll for free"
                          : "Buy course"}
                </button>
                {!checkingEnrollment &&
                  !isEnrolled &&
                  curriculum?.sections.some((section) =>
                    section.lessons.some((lesson) => lesson.isPreview),
                  ) && (
                    <Link
                      to={`/learn/${course._id}`}
                      className="mt-3 block w-full rounded-xl border border-[#49BBBD] py-3 text-center font-semibold text-[#159b9d] hover:bg-[#49BBBD]/5"
                    >
                      Watch free preview
                    </Link>
                  )}
              </>
            ) : !user ? (
              <div className="mt-6 space-y-3">
                <p className="text-center text-sm text-muted-foreground">
                  Sign in with a student account to enroll in this course.
                </p>
                <Link
                  to="/"
                  className="block w-full rounded-xl bg-[#49BBBD] py-3 text-center font-semibold text-white hover:bg-[#3da9ab]"
                >
                  Log in to continue
                </Link>
              </div>
            ) : (
              <p className="mt-6 text-center text-sm text-muted-foreground">
                Enrollment and checkout are available to student accounts.
              </p>
            )}
            {user?.role === "instructor" && (
              <Link
                to="/instructor"
                className="block text-center text-sm text-[#159b9d] mt-4"
              >
                Manage your courses
              </Link>
            )}
            <div className="border-t border-border mt-6 pt-5 space-y-2 text-sm text-muted-foreground">
              <p>✓ Lifetime access after enrollment</p>
              <p>✓ Learn at your own pace</p>
              <p>✓ Track your learning progress</p>
            </div>
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  );
}
