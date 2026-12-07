import { useMemo, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import Navbar from "../Component/layout/Navbar";
import { useCourse } from "../features/Courses/useCourse";
import { useCourseLessons } from "../features/Lessons/useCourseLessons";
import { useLesson } from "../features/Lessons/useLesson";
import { useCourseProgress } from "../features/Progress/useCourseProgress";
import { useCheckEnrollment } from "../features/enrollments/useCheckEnrollment";
import { useUpdateLessonProgress } from "../features/Progress/useUpdateLessonProgress";

export default function CourseViewPage() {
  const { courseId = "" } = useParams();
  const {
    data: course,
    isPending: coursePending,
    isError: courseError,
  } = useCourse(courseId);
  const {
    data: curriculum,
    isPending: curriculumPending,
    isError: curriculumError,
  } = useCourseLessons(courseId);
  const {
    data: isEnrolled,
    isPending: enrollmentPending,
    isError: enrollmentError,
  } = useCheckEnrollment(courseId);
  const {
    data: progress,
    isPending: progressPending,
    isError: progressError,
    refetch: refetchProgress,
  } = useCourseProgress(isEnrolled ? courseId : "");
  const { update, isPending: updating } = useUpdateLessonProgress();

  const allLessons = useMemo(
    () =>
      curriculum?.sections.flatMap((section) =>
        section.lessons.map((lesson) => ({ ...lesson, section: section.name })),
      ) ?? [],
    [curriculum],
  );
  const [currentLessonId, setCurrentLessonId] = useState("");
  const visibleLessons = isEnrolled
    ? allLessons
    : allLessons.filter((lesson) => lesson.isPreview);
  const activeLessonId = visibleLessons.some(
    (lesson) => lesson.id === currentLessonId,
  )
    ? currentLessonId
    : (visibleLessons[0]?.id ?? "");
  const {
    data: currentLesson,
    isPending: lessonPending,
    isError: lessonError,
  } = useLesson(!enrollmentPending && !enrollmentError ? activeLessonId : "");

  const progressByLesson = new Map(
    (progress?.lessons ?? []).map(
      (lesson) => [lesson._id, lesson.isCompleted] as const,
    ),
  );
  const isCompleted = progressByLesson.get(activeLessonId) ?? false;
  const activeIndex = visibleLessons.findIndex(
    (lesson) => lesson.id === activeLessonId,
  );

  if (
    coursePending ||
    curriculumPending ||
    enrollmentPending ||
    (isEnrolled && progressPending)
  ) {
    return (
      <div className="grid min-h-screen place-items-center text-slate-600">
        Loading your classroom...
      </div>
    );
  }
  if (courseError || curriculumError || !course || !curriculum) {
    return (
      <div className="grid min-h-screen place-items-center px-4 text-center">
        <div>
          <p className="font-semibold text-red-600">
            Course content could not be loaded.
          </p>
          <Link to="/courses" className="mt-3 inline-block text-[#159b9d]">
            Back to courses
          </Link>
        </div>
      </div>
    );
  }
  if (enrollmentError) {
    return (
      <div className="grid min-h-screen place-items-center px-4 text-center">
        <div>
          <p className="font-semibold text-red-600">
            We could not verify your enrollment.
          </p>
          <Link
            to={`/courses/${course.slug}`}
            className="mt-3 inline-block text-[#159b9d]"
          >
            Return to course
          </Link>
        </div>
      </div>
    );
  }
  if (!isEnrolled && visibleLessons.length === 0) {
    return <Navigate to={`/courses/${course.slug}`} replace />;
  }

  const handleToggleCompletion = () => {
    if (!currentLesson) return;
    update({
      courseId,
      lessonId: currentLesson._id,
      isCompleted: !isCompleted,
    });
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <header className="bg-[#2D3E50] px-4 py-5 text-white lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <div>
            <Link
              to={`/courses/${course.slug}`}
              className="text-sm text-white/70 hover:text-white"
            >
              ← Course overview
            </Link>
            <h1 className="mt-2 text-xl font-bold lg:text-2xl">
              {course.title}
            </h1>
            <p className="mt-1 text-sm text-white/70">
              {currentLesson?.title ?? "Select a lesson"}
            </p>
          </div>
          <div className="min-w-44">
            {isEnrolled ? (
              <>
                <div className="mb-2 flex justify-between text-xs">
                  <span>Course progress</span>
                  <span>{progress?.progressPercentage ?? 0}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/20">
                  <div
                    className="h-full bg-[#49BBBD] transition-all"
                    style={{ width: `${progress?.progressPercentage ?? 0}%` }}
                  />
                </div>
              </>
            ) : (
              <span className="text-sm font-semibold text-white/80">
                Free preview mode
              </span>
            )}
          </div>
        </div>
      </header>

      <div className="flex flex-1 flex-col lg:flex-row">
        <aside className="w-full border-b border-border bg-card p-4 lg:max-h-[calc(100vh-150px)] lg:w-80 lg:shrink-0 lg:overflow-y-auto lg:border-b-0 lg:border-r">
          <h2 className="mb-4 font-bold">Course content</h2>
          {curriculum.sections.length === 0 && (
            <p className="text-sm text-muted-foreground">
              No lessons have been added yet.
            </p>
          )}
          {curriculum.sections.map((section) => (
            <section key={section.name} className="mb-5">
              <h3 className="mb-2 text-sm font-semibold">{section.name}</h3>
              <div className="space-y-1">
                {section.lessons
                  .filter((lesson) => isEnrolled || lesson.isPreview)
                  .map((lesson) => {
                    const done = progressByLesson.get(lesson.id) ?? false;
                    return (
                      <button
                        key={lesson.id}
                        type="button"
                        onClick={() => setCurrentLessonId(lesson.id)}
                        aria-current={
                          activeLessonId === lesson.id ? "true" : undefined
                        }
                        className={`flex w-full items-center gap-2 rounded-lg px-3 py-3 text-left text-sm ${activeLessonId === lesson.id ? "bg-[#49BBBD] text-white" : "hover:bg-muted"}`}
                      >
                        <span aria-label={done ? "Completed" : "Not completed"}>
                          {done ? "✓" : "○"}
                        </span>
                        <span className="min-w-0 flex-1">{lesson.title}</span>
                        <span className="text-xs opacity-70">
                          {lesson.duration}m
                        </span>
                      </button>
                    );
                  })}
              </div>
            </section>
          ))}
        </aside>

        <main className="mx-auto w-full max-w-5xl flex-1 p-4 lg:p-8">
          {lessonPending ? (
            <p className="text-muted-foreground">Loading lesson...</p>
          ) : lessonError ? (
            <p role="alert" className="text-red-600">
              Unable to load this lesson. Select it again or refresh the page.
            </p>
          ) : currentLesson ? (
            <>
              <div className="aspect-video overflow-hidden rounded-xl bg-black">
                {currentLesson.videoUrl ? (
                  <video
                    key={currentLesson._id}
                    controls
                    playsInline
                    className="h-full w-full"
                    poster={course.thumbnail}
                  >
                    <source src={currentLesson.videoUrl} />
                  </video>
                ) : (
                  <div className="grid h-full place-items-center px-4 text-center text-white">
                    Video has not been uploaded for this lesson.
                  </div>
                )}
              </div>
              <div className="mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row">
                <div>
                  <p className="text-sm text-[#159b9d]">
                    {currentLesson.section}
                  </p>
                  <h2 className="mt-1 text-2xl font-bold">
                    {currentLesson.title}
                  </h2>
                  <p className="mt-3 text-muted-foreground">
                    {currentLesson.description}
                  </p>
                </div>
                {isEnrolled && (
                  <button
                    type="button"
                    disabled={updating}
                    onClick={handleToggleCompletion}
                    aria-pressed={isCompleted}
                    className={`shrink-0 rounded-lg px-5 py-3 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60 ${isCompleted ? "bg-slate-600 hover:bg-slate-700" : "bg-[#49BBBD] hover:bg-[#3da9ab]"}`}
                  >
                    {updating
                      ? "Saving..."
                      : isCompleted
                        ? "Mark as incomplete"
                        : "Mark as complete"}
                  </button>
                )}
              </div>
              {isEnrolled && progressError && (
                <div
                  role="alert"
                  className="mt-3 flex flex-wrap items-center gap-3 text-sm"
                >
                  <p className="text-red-600">Progress could not be loaded.</p>

                  <button
                    type="button"
                    onClick={() => refetchProgress()}
                    disabled={progressPending}
                    className="font-semibold text-[#159b9d] hover:underline disabled:opacity-50"
                  >
                    {progressPending ? "Retrying..." : "Retry"}
                  </button>
                </div>
              )}
              <div className="mt-10 flex justify-between border-t border-border pt-5">
                <button
                  type="button"
                  disabled={activeIndex <= 0}
                  onClick={() =>
                    setCurrentLessonId(visibleLessons[activeIndex - 1].id)
                  }
                  className="text-sm font-semibold disabled:opacity-40"
                >
                  ← Previous lesson
                </button>
                <button
                  type="button"
                  disabled={
                    activeIndex < 0 || activeIndex >= visibleLessons.length - 1
                  }
                  onClick={() =>
                    setCurrentLessonId(visibleLessons[activeIndex + 1].id)
                  }
                  className="text-sm font-semibold disabled:opacity-40"
                >
                  Next lesson →
                </button>
              </div>
            </>
          ) : (
            <p className="text-muted-foreground">
              Select a lesson from the curriculum.
            </p>
          )}
        </main>
      </div>
    </div>
  );
}
