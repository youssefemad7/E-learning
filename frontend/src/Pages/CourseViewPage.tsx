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
  const { data: course, isPending: coursePending } = useCourse(courseId);
  const { data: curriculum, isPending: curriculumPending } =
    useCourseLessons(courseId);
  const { data: isEnrolled, isPending: enrollmentPending } =
    useCheckEnrollment(courseId);
  const { data: progress, isPending: progressPending } = useCourseProgress(
    isEnrolled ? courseId : "",
  );
  const { update, isPending: updating } = useUpdateLessonProgress();
  const allLessons = useMemo(
    () =>
      curriculum?.sections.flatMap((section) =>
        section.lessons.map((lesson) => ({ ...lesson, section: section.name })),
      ) ?? [],
    [curriculum],
  );
  const [currentLessonId, setCurrentLessonId] = useState("");
  const activeLessonId = currentLessonId || allLessons[0]?.id || "";
  const { data: currentLesson, isPending: lessonPending } = useLesson(
    isEnrolled ? activeLessonId : "",
  );
  const completedIds = new Set(
    progress?.lessons
      .filter((lesson) => lesson.isCompleted)
      .map((lesson) => lesson._id) ?? [],
  );
  const selectedProgress = progress?.lessons.find(
    (lesson) => lesson._id === activeLessonId,
  );
  const isCompleted =
    selectedProgress?.isCompleted ?? completedIds.has(activeLessonId);

  if (
    coursePending ||
    curriculumPending ||
    enrollmentPending ||
    (isEnrolled && progressPending)
  )
    return (
      <div className="min-h-screen grid place-items-center">
        Loading your classroom...
      </div>
    );
  if (!course || !curriculum)
    return (
      <div className="min-h-screen grid place-items-center">
        Course content is unavailable.
      </div>
    );
  if (!isEnrolled) return <Navigate to={`/courses/${course.slug}`} replace />;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <header className="bg-[#2D3E50] text-white px-4 py-5 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-4">
          <div>
            <Link
              to={`/courses/${course.slug}`}
              className="text-sm text-white/70"
            >
              ← Course overview
            </Link>
            <h1 className="text-xl lg:text-2xl font-bold mt-2">
              {course.title}
            </h1>
            <p className="text-sm text-white/70 mt-1">
              {currentLesson?.title ?? "Select a lesson"}
            </p>
          </div>
          <div className="min-w-44">
            <div className="flex justify-between text-xs mb-2">
              <span>Course progress</span>
              <span>{progress?.progressPercentage ?? 0}%</span>
            </div>
            <div className="h-2 rounded-full bg-white/20 overflow-hidden">
              <div
                className="h-full bg-[#49BBBD]"
                style={{ width: `${progress?.progressPercentage ?? 0}%` }}
              />
            </div>
          </div>
        </div>
      </header>
      <div className="flex-1 flex flex-col lg:flex-row">
        <aside className="w-full lg:w-80 border-r border-border bg-card p-4 overflow-y-auto lg:max-h-[calc(100vh-150px)]">
          <h2 className="font-bold mb-4">Course content</h2>
          {curriculum.sections.map((section) => (
            <section key={section.name} className="mb-5">
              <h3 className="text-sm font-semibold mb-2">{section.name}</h3>
              <div className="space-y-1">
                {section.lessons.map((lesson) => {
                  const done = completedIds.has(lesson.id);
                  return (
                    <button
                      key={lesson.id}
                      onClick={() => setCurrentLessonId(lesson.id)}
                      className={`w-full text-left rounded-lg px-3 py-3 text-sm flex items-center gap-2 ${activeLessonId === lesson.id ? "bg-[#49BBBD] text-white" : "hover:bg-muted"}`}
                    >
                      <span>{done ? "✓" : "○"}</span>
                      <span className="flex-1">{lesson.title}</span>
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
        <main className="flex-1 p-4 lg:p-8 max-w-5xl">
          {lessonPending ? (
            <p>Loading lesson...</p>
          ) : currentLesson ? (
            <>
              <div className="rounded-xl overflow-hidden bg-black aspect-video">
                {currentLesson.videoUrl ? (
                  <video
                    key={currentLesson._id}
                    controls
                    className="w-full h-full"
                    poster={course.thumbnail}
                  >
                    <source src={currentLesson.videoUrl} />
                  </video>
                ) : (
                  <div className="h-full grid place-items-center text-white">
                    Video has not been uploaded for this lesson.
                  </div>
                )}
              </div>
              <div className="mt-6 flex flex-wrap justify-between items-start gap-4">
                <div>
                  <p className="text-sm text-[#159b9d]">
                    {currentLesson.section}
                  </p>
                  <h2 className="text-2xl font-bold mt-1">
                    {currentLesson.title}
                  </h2>
                  <p className="text-muted-foreground mt-3">
                    {currentLesson.description}
                  </p>
                </div>
                <button
                  disabled={updating || isCompleted}
                  onClick={() =>
                    update({
                      courseId,
                      lessonId: currentLesson._id,
                      isCompleted: true,
                    })
                  }
                  className="rounded-lg bg-[#49BBBD] text-white px-5 py-3 font-semibold disabled:opacity-50"
                >
                  {isCompleted
                    ? "Completed ✓"
                    : updating
                      ? "Saving..."
                      : "Mark as complete"}
                </button>
              </div>
              <div className="flex justify-between mt-10 pt-5 border-t border-border">
                <button
                  disabled={
                    !allLessons.length ||
                    allLessons.findIndex(
                      (lesson) => lesson.id === activeLessonId,
                    ) <= 0
                  }
                  onClick={() => {
                    const index = allLessons.findIndex(
                      (lesson) => lesson.id === activeLessonId,
                    );
                    setCurrentLessonId(allLessons[index - 1].id);
                  }}
                  className="text-sm font-semibold disabled:opacity-40"
                >
                  ← Previous lesson
                </button>
                <button
                  disabled={
                    !allLessons.length ||
                    allLessons.findIndex(
                      (lesson) => lesson.id === activeLessonId,
                    ) >=
                      allLessons.length - 1
                  }
                  onClick={() => {
                    const index = allLessons.findIndex(
                      (lesson) => lesson.id === activeLessonId,
                    );
                    setCurrentLessonId(allLessons[index + 1].id);
                  }}
                  className="text-sm font-semibold disabled:opacity-40"
                >
                  Next lesson →
                </button>
              </div>
            </>
          ) : (
            <p>Select a lesson from the curriculum.</p>
          )}
        </main>
      </div>
    </div>
  );
}
