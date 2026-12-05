import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { FormEvent } from "react";
import Navbar from "../Component/layout/Navbar";
import Footer from "../Component/layout/Footer";
import { useCourses } from "../features/Courses/useCourses";
import { useCategoryTree } from "../features/Categories/useCategoryTree";
import { useCreateCourse } from "../features/Courses/useCreateCourse";
import { useUpdateCourse } from "../features/Courses/useUpdateCourse";
import { useDeleteCourse } from "../features/Courses/useDeleteCourse";
import { useSubmitCourseForReview } from "../features/Courses/useSubmitCourseForReview";
import { useUnpublishCourse } from "../features/Courses/useUnpublishCourse";
import { useCourseLessons } from "../features/Lessons/useCourseLessons";
import { useCreateLesson } from "../features/Lessons/useCreateLesson";
import { useDeleteLesson } from "../features/Lessons/useDeleteLesson";
import { useUpdateLesson } from "../features/Lessons/useUpdateLesson";
import { useLesson } from "../features/Lessons/useLesson";
import { useRenameSection } from "../features/Lessons/useRenameSection";
import { useReorderSections } from "../features/Lessons/useReorderSections";
import { useReorderLessons } from "../features/Lessons/useReorderLessons";
import {
  findAll as findAllCoursesApi,
  type CreateCoursePayload,
  type CourseLevel,
  type GetCoursesParams,
} from "../services/ApiCourses";

type CategoryNode = { _id: string; name: string; children?: CategoryNode[] };
type CurriculumLesson = {
  id: string;
  title: string;
  duration: number;
  isPreview: boolean;
};
type CurriculumSection = {
  name: string;
  sectionOrder: number;
  lessons: CurriculumLesson[];
};

function flatten(nodes: CategoryNode[]): CategoryNode[] {
  return nodes.flatMap((node) => [node, ...flatten(node.children ?? [])]);
}

const PAGE_SIZE = 5;

const fieldClass =
  "mt-1 w-full rounded-lg border border-border bg-background p-3 text-sm";

export default function InstructorDashboardPage() {
  const [currentPage, setCurrentPage] = useState(1);

  const courseParams: GetCoursesParams = {
    pageNumber: currentPage,
    coursePerPage: PAGE_SIZE,
  };

  const {
    data: courses = [],
    isPending,
    isError: coursesError,
  } = useCourses(courseParams);

  const nextPageQuery = useQuery({
    queryKey: ["courses", "instructor-next-page-check", currentPage],
    queryFn: () =>
      findAllCoursesApi({
        ...courseParams,
        pageNumber: currentPage + 1,
      }),
    enabled: !isPending && !coursesError && courses.length === PAGE_SIZE,
  });

  const hasNextPage = (nextPageQuery.data?.length ?? 0) > 0;
  const { data: tree = [], isError: categoriesError } = useCategoryTree();
  const categories = flatten(tree as CategoryNode[]);

  const { create: createCourse, isPending: creatingCourse } = useCreateCourse();
  const { update: updateCourse, isPending: updatingCourse } = useUpdateCourse();
  const { remove: deleteCourse, isPending: deletingCourse } = useDeleteCourse();
  const { submitForReview, isPending: submitting } = useSubmitCourseForReview();
  const { unpublish, isPending: unpublishing } = useUnpublishCourse();

  const [selectedCourseIdState, setSelectedCourseId] = useState("");
  const selectedCourseId = selectedCourseIdState || courses[0]?._id || "";
  const {
    data: curriculum,
    isPending: curriculumPending,
    isError: curriculumError,
  } = useCourseLessons(selectedCourseId);
  const { create: createLesson, isPending: creatingLesson } = useCreateLesson();
  const { deleteLesson, isPending: deletingLesson } = useDeleteLesson();
  const { update: updateLesson, isPending: updatingLesson } = useUpdateLesson();
  const { data: editingLesson, isPending: editingLessonPending, isError: editingLessonError } = useLesson(editingLessonId);
  const { rename: renameSection, isPending: renamingSection } =
    useRenameSection();
  const { reorder: reorderSections, isPending: reorderingSections } =
    useReorderSections();
  const { reorder: reorderLessons, isPending: reorderingLessons } =
    useReorderLessons();

  const [courseForm, setCourseForm] = useState({
    title: "",
    description: "",
    thumbnail: "",
    price: "0",
    level: "beginner" as CourseLevel,
    category: "",
    requirements: "",
    learningOutcomes: "",
  });
  const [lessonForm, setLessonForm] = useState({
    title: "",
    description: "",
    videoUrl: "",
    duration: "10",
    section: "Getting started",
    isPreview: false,
  });
  const [editingCourseId, setEditingCourseId] = useState("");
  const [editingCourseForm, setEditingCourseForm] = useState({
    title: "",
    description: "",
    thumbnail: "",
    price: "0",
    level: "beginner" as CourseLevel,
    category: "",
    requirements: "",
    learningOutcomes: "",
  });
  const [editingLessonId, setEditingLessonId] = useState("");
  const [editingLessonForm, setEditingLessonForm] = useState({
    title: "",
    description: "",
    videoUrl: "",
    duration: "10",
    section: "",
    isPreview: false,
  });
  const [editingSectionName, setEditingSectionName] = useState("");
  const [newSectionName, setNewSectionName] = useState("");

  const handleCreateCourse = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const payload: CreateCoursePayload = {
      title: courseForm.title.trim(),
      description: courseForm.description.trim(),
      thumbnail: courseForm.thumbnail.trim(),
      price: Number(courseForm.price),
      level: courseForm.level,
      category: courseForm.category,
      requirements: courseForm.requirements
        .split("\n")
        .map((value) => value.trim())
        .filter(Boolean),
      learningOutcomes: courseForm.learningOutcomes
        .split("\n")
        .map((value) => value.trim())
        .filter(Boolean),
    };
    createCourse(payload, {
      onSuccess: () =>
        setCourseForm({
          title: "",
          description: "",
          thumbnail: "",
          price: "0",
          level: "beginner",
          category: "",
          requirements: "",
          learningOutcomes: "",
        }),
    });
  };

  const handleCreateLesson = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedCourseId) return;
    createLesson(
      {
        courseId: selectedCourseId,
        payload: { ...lessonForm, duration: Number(lessonForm.duration) },
      },
      {
        onSuccess: () =>
          setLessonForm({
            title: "",
            description: "",
            videoUrl: "",
            duration: "10",
            section: "Getting started",
            isPreview: false,
          }),
      },
    );
  };

  const handleSaveCourse = (courseId: string) => {
    const requirements = editingCourseForm.requirements
      .split("\n")
      .map((value) => value.trim())
      .filter(Boolean);

    const learningOutcomes = editingCourseForm.learningOutcomes
      .split("\n")
      .map((value) => value.trim())
      .filter(Boolean);

    const price = Number(editingCourseForm.price);

    if (
      !editingCourseForm.title.trim() ||
      !editingCourseForm.description.trim() ||
      !editingCourseForm.thumbnail.trim() ||
      !editingCourseForm.category ||
      !Number.isFinite(price) ||
      price < 0 ||
      requirements.length === 0 ||
      learningOutcomes.length === 0
    ) {
      return;
    }

    updateCourse(
      {
        id: courseId,
        payload: {
          title: editingCourseForm.title.trim(),
          description: editingCourseForm.description.trim(),
          thumbnail: editingCourseForm.thumbnail.trim(),
          price,
          level: editingCourseForm.level,
          category: editingCourseForm.category,
          requirements,
          learningOutcomes,
        },
      },
      {
        onSuccess: () => setEditingCourseId(""),
      },
    );
  };

  useEffect(() => {
    if (!editingLesson || editingLesson._id !== editingLessonId) return;

    setEditingLessonForm({
      title: editingLesson.title,
      description: editingLesson.description,
      videoUrl: editingLesson.videoUrl,
      duration: String(editingLesson.duration),
      section: editingLesson.section,
      isPreview: editingLesson.isPreview,
    });
  }, [editingLesson, editingLessonId]);

  const handleSaveLesson = (lessonId: string) => {
    const duration = Number(editingLessonForm.duration);

    if (
      !editingLessonForm.title.trim() ||
      !editingLessonForm.description.trim() ||
      !editingLessonForm.videoUrl.trim() ||
      !editingLessonForm.section.trim() ||
      !Number.isInteger(duration) ||
      duration < 1 ||
      !selectedCourseId
    ) {
      return;
    }

    updateLesson(
      {
        courseId: selectedCourseId,
        lessonId,
        payload: {
          title: editingLessonForm.title.trim(),
          description: editingLessonForm.description.trim(),
          videoUrl: editingLessonForm.videoUrl.trim(),
          duration,
          section: editingLessonForm.section.trim(),
          isPreview: editingLessonForm.isPreview,
        },
      },
      {
        onSuccess: () => setEditingLessonId(""),
      },
    );
  };

  const moveSection = (
    sections: CurriculumSection[],
    index: number,
    direction: -1 | 1,
  ) => {
    const target = index + direction;
    if (target < 0 || target >= sections.length || !selectedCourseId) return;
    const names = sections.map((section) => section.name);
    [names[index], names[target]] = [names[target], names[index]];
    reorderSections({ courseId: selectedCourseId, sectionNames: names });
  };

  const moveLesson = (
    section: CurriculumSection,
    index: number,
    direction: -1 | 1,
  ) => {
    const target = index + direction;
    if (target < 0 || target >= section.lessons.length || !selectedCourseId)
      return;
    const lessons = [...section.lessons];
    [lessons[index], lessons[target]] = [lessons[target], lessons[index]];
    reorderLessons({
      courseId: selectedCourseId,
      sectionName: section.name,
      lessonIds: lessons.map((lesson) => lesson.id),
    });
  };

  const sections = (curriculum?.sections ?? []) as CurriculumSection[];

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-sm font-semibold text-[#159b9d]">
            Instructor workspace
          </p>
          <h1 className="mt-1 text-3xl font-bold text-[#2D3E50]">
            Manage your courses
          </h1>
          <p className="mt-2 text-muted-foreground">
            Create course content, manage lessons and sections, and submit
            courses for admin review.
          </p>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[minmax(300px,0.85fr)_minmax(0,1.4fr)]">
          <section className="rounded-2xl border border-border bg-card p-5 sm:p-6">
            <h2 className="mb-5 text-xl font-bold">Create a course</h2>
            {categoriesError && (
              <p role="alert" className="mb-4 text-sm text-red-600">
                Unable to load categories. Refresh and try again.
              </p>
            )}
            <form onSubmit={handleCreateCourse} className="space-y-4">
              <label className="block text-sm font-medium">
                Title
                <input
                  required
                  maxLength={120}
                  value={courseForm.title}
                  onChange={(event) =>
                    setCourseForm({ ...courseForm, title: event.target.value })
                  }
                  className={fieldClass}
                />
              </label>
              <label className="block text-sm font-medium">
                Description
                <textarea
                  required
                  rows={3}
                  value={courseForm.description}
                  onChange={(event) =>
                    setCourseForm({
                      ...courseForm,
                      description: event.target.value,
                    })
                  }
                  className={fieldClass}
                />
              </label>
              <label className="block text-sm font-medium">
                Thumbnail URL
                <input
                  required
                  type="url"
                  value={courseForm.thumbnail}
                  onChange={(event) =>
                    setCourseForm({
                      ...courseForm,
                      thumbnail: event.target.value,
                    })
                  }
                  className={fieldClass}
                />
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label className="block text-sm font-medium">
                  Price (EGP)
                  <input
                    required
                    min="0"
                    step="1"
                    type="number"
                    value={courseForm.price}
                    onChange={(event) =>
                      setCourseForm({
                        ...courseForm,
                        price: event.target.value,
                      })
                    }
                    className={fieldClass}
                  />
                </label>
                <label className="block text-sm font-medium">
                  Level
                  <select
                    value={courseForm.level}
                    onChange={(event) =>
                      setCourseForm({
                        ...courseForm,
                        level: event.target.value as CourseLevel,
                      })
                    }
                    className={fieldClass}
                  >
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                  </select>
                </label>
              </div>
              <label className="block text-sm font-medium">
                Category
                <select
                  required
                  value={courseForm.category}
                  onChange={(event) =>
                    setCourseForm({
                      ...courseForm,
                      category: event.target.value,
                    })
                  }
                  className={fieldClass}
                >
                  <option value="">Choose category</option>
                  {categories.map((item) => (
                    <option key={item._id} value={item._id}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block text-sm font-medium">
                Requirements{" "}
                <span className="font-normal text-muted-foreground">
                  (one per line)
                </span>
                <textarea
                  required
                  rows={2}
                  value={courseForm.requirements}
                  onChange={(event) =>
                    setCourseForm({
                      ...courseForm,
                      requirements: event.target.value,
                    })
                  }
                  className={fieldClass}
                />
              </label>
              <label className="block text-sm font-medium">
                Learning outcomes{" "}
                <span className="font-normal text-muted-foreground">
                  (one per line)
                </span>
                <textarea
                  required
                  rows={2}
                  value={courseForm.learningOutcomes}
                  onChange={(event) =>
                    setCourseForm({
                      ...courseForm,
                      learningOutcomes: event.target.value,
                    })
                  }
                  className={fieldClass}
                />
              </label>
              <button
                type="submit"
                disabled={creatingCourse || categories.length === 0}
                className="w-full rounded-lg bg-[#49BBBD] py-3 font-semibold text-white hover:bg-[#3da9ab] disabled:opacity-50"
              >
                {creatingCourse ? "Creating..." : "Create course draft"}
              </button>
            </form>
          </section>

          <div className="space-y-6">
            <section className="rounded-2xl border border-border bg-card p-5 sm:p-6">
              <h2 className="mb-4 text-xl font-bold">Your courses</h2>
              {isPending ? (
                <p className="py-6 text-muted-foreground">
                  Loading your courses...
                </p>
              ) : coursesError ? (
                <p role="alert" className="py-6 text-red-600">
                  Unable to load your courses. Please refresh and try again.
                </p>
              ) : courses.length === 0 ? (
                <div className="rounded-xl border border-dashed border-border p-8 text-center">
                  <p className="font-semibold">
                    You have not created any courses yet.
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Use the form to create your first draft.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {courses.map((course) => (
                    <article
                      key={course._id}
                      className={`rounded-xl border p-4 ${selectedCourseId === course._id ? "border-[#49BBBD] bg-[#49BBBD]/5" : "border-border"}`}
                    >
                      {editingCourseId === course._id ? (
                        <div className="space-y-3">
                          <label className="block text-sm font-medium">
                            Course title
                            <input
                              required
                              minLength={8}
                              maxLength={120}
                              value={editingCourseForm.title}
                              onChange={(event) =>
                                setEditingCourseForm({
                                  ...editingCourseForm,
                                  title: event.target.value,
                                })
                              }
                              className={fieldClass}
                            />
                          </label>

                          <label className="block text-sm font-medium">
                            Description
                            <textarea
                              required
                              minLength={16}
                              rows={3}
                              value={editingCourseForm.description}
                              onChange={(event) =>
                                setEditingCourseForm({
                                  ...editingCourseForm,
                                  description: event.target.value,
                                })
                              }
                              className={fieldClass}
                            />
                          </label>

                          <label className="block text-sm font-medium">
                            Thumbnail URL
                            <input
                              required
                              type="url"
                              value={editingCourseForm.thumbnail}
                              onChange={(event) =>
                                setEditingCourseForm({
                                  ...editingCourseForm,
                                  thumbnail: event.target.value,
                                })
                              }
                              className={fieldClass}
                            />
                          </label>

                          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <label className="block text-sm font-medium">
                              Price (EGP)
                              <input
                                required
                                type="number"
                                min="0"
                                step="1"
                                value={editingCourseForm.price}
                                onChange={(event) =>
                                  setEditingCourseForm({
                                    ...editingCourseForm,
                                    price: event.target.value,
                                  })
                                }
                                className={fieldClass}
                              />
                            </label>

                            <label className="block text-sm font-medium">
                              Level
                              <select
                                value={editingCourseForm.level}
                                onChange={(event) =>
                                  setEditingCourseForm({
                                    ...editingCourseForm,
                                    level: event.target.value as CourseLevel,
                                  })
                                }
                                className={fieldClass}
                              >
                                <option value="beginner">Beginner</option>
                                <option value="intermediate">
                                  Intermediate
                                </option>
                                <option value="advanced">Advanced</option>
                              </select>
                            </label>
                          </div>

                          <label className="block text-sm font-medium">
                            Category
                            <select
                              required
                              value={editingCourseForm.category}
                              onChange={(event) =>
                                setEditingCourseForm({
                                  ...editingCourseForm,
                                  category: event.target.value,
                                })
                              }
                              className={fieldClass}
                            >
                              <option value="">Choose category</option>
                              {categories.map((item) => (
                                <option key={item._id} value={item._id}>
                                  {item.name}
                                </option>
                              ))}
                            </select>
                          </label>

                          <label className="block text-sm font-medium">
                            Requirements
                            <span className="font-normal text-muted-foreground">
                              {" "}
                              (one per line)
                            </span>
                            <textarea
                              required
                              rows={3}
                              value={editingCourseForm.requirements}
                              onChange={(event) =>
                                setEditingCourseForm({
                                  ...editingCourseForm,
                                  requirements: event.target.value,
                                })
                              }
                              className={fieldClass}
                            />
                          </label>

                          <label className="block text-sm font-medium">
                            Learning outcomes
                            <span className="font-normal text-muted-foreground">
                              {" "}
                              (one per line)
                            </span>
                            <textarea
                              required
                              rows={3}
                              value={editingCourseForm.learningOutcomes}
                              onChange={(event) =>
                                setEditingCourseForm({
                                  ...editingCourseForm,
                                  learningOutcomes: event.target.value,
                                })
                              }
                              className={fieldClass}
                            />
                          </label>

                          <div className="flex justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => setEditingCourseId("")}
                              className="rounded-lg border border-border px-4 py-2 text-sm"
                            >
                              Cancel
                            </button>

                            <button
                              type="button"
                              disabled={
                                updatingCourse || categories.length === 0
                              }
                              onClick={() => handleSaveCourse(course._id)}
                              className="rounded-lg bg-[#49BBBD] px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
                            >
                              {updatingCourse ? "Saving..." : "Save changes"}
                            </button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <div className="flex flex-wrap items-start justify-between gap-3">
                            <button
                              type="button"
                              onClick={() => setSelectedCourseId(course._id)}
                              className="min-w-0 flex-1 text-left"
                            >
                              <span className="block font-semibold text-[#2D3E50]">
                                {course.title}
                              </span>
                              <span className="mt-1 block text-xs capitalize text-muted-foreground">
                                {course.status.replaceAll("_", " ")}
                              </span>
                            </button>
                            <span className="text-sm font-semibold">
                              {course.price === 0
                                ? "Free"
                                : `EGP ${course.price.toLocaleString("en-EG")}`}
                            </span>
                          </div>
                          <div className="mt-3 flex flex-wrap gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingCourseId(course._id);

                                setEditingCourseForm({
                                  title: course.title,
                                  description: course.description,
                                  thumbnail: course.thumbnail,
                                  price: String(course.price),
                                  level: course.level,
                                  category: course.category,
                                  requirements: course.requirements.join("\n"),
                                  learningOutcomes:
                                    course.learningOutcomes.join("\n"),
                                });
                              }}
                              className="rounded-md border border-border px-3 py-2 text-xs font-semibold"
                            >
                              Edit details
                            </button>
                            {(course.status === "draft" ||
                              course.status === "rejected") && (
                              <button
                                type="button"
                                disabled={submitting}
                                onClick={() => submitForReview(course._id)}
                                className="rounded-md bg-[#49BBBD] px-3 py-2 text-xs font-semibold text-white disabled:opacity-50"
                              >
                                Submit for review
                              </button>
                            )}
                            {course.status === "published" && (
                              <button
                                type="button"
                                disabled={unpublishing}
                                onClick={() => unpublish(course._id)}
                                className="rounded-md border border-border px-3 py-2 text-xs font-semibold disabled:opacity-50"
                              >
                                Unpublish
                              </button>
                            )}
                            {course.status !== "published" && (
                              <button
                                type="button"
                                disabled={deletingCourse}
                                onClick={() => {
                                  if (
                                    window.confirm(
                                      `Delete course "${course.title}"?`,
                                    )
                                  )
                                    deleteCourse(course._id);
                                }}
                                className="rounded-md border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 disabled:opacity-50"
                              >
                                Delete
                              </button>
                            )}
                          </div>
                          {course.rejectionReason && (
                            <p className="mt-3 rounded-lg bg-red-50 p-3 text-xs text-red-700">
                              Review feedback: {course.rejectionReason}
                            </p>
                          )}
                        </>
                      )}
                    </article>
                  ))}
                </div>
              )}

              {!isPending && !coursesError && courses.length > 0 && (
                <nav
                  aria-label="Instructor course pages"
                  className="mt-6 flex flex-wrap items-center justify-center gap-4"
                >
                  <button
                    type="button"
                    disabled={currentPage === 1}
                    onClick={() => {
                      setCurrentPage((page) => page - 1);
                      setSelectedCourseId("");
                    }}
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
                    onClick={() => {
                      setCurrentPage((page) => page + 1);
                      setSelectedCourseId("");
                    }}
                    className="rounded-lg border border-border px-4 py-2 text-sm disabled:opacity-40"
                  >
                    Next
                  </button>
                </nav>
              )}
            </section>

            <section className="rounded-2xl border border-border bg-card p-5 sm:p-6">
              <h2 className="mb-4 text-xl font-bold">Curriculum manager</h2>
              <label className="mb-5 block text-sm font-medium">
                Select course
                <select
                  value={selectedCourseId}
                  onChange={(event) => setSelectedCourseId(event.target.value)}
                  className={fieldClass}
                >
                  <option value="">Choose a course</option>
                  {courses.map((course) => (
                    <option key={course._id} value={course._id}>
                      {course.title}
                    </option>
                  ))}
                </select>
              </label>

              <form
                onSubmit={handleCreateLesson}
                className="mb-6 space-y-3 border-b border-border pb-6"
              >
                <h3 className="font-semibold">Add a lesson</h3>
                <input
                  required
                  placeholder="Lesson title"
                  value={lessonForm.title}
                  onChange={(event) =>
                    setLessonForm({ ...lessonForm, title: event.target.value })
                  }
                  className={fieldClass}
                />
                <textarea
                  required
                  rows={2}
                  placeholder="Lesson description"
                  value={lessonForm.description}
                  onChange={(event) =>
                    setLessonForm({
                      ...lessonForm,
                      description: event.target.value,
                    })
                  }
                  className={fieldClass}
                />
                <input
                  required
                  type="url"
                  placeholder="Direct video URL"
                  value={lessonForm.videoUrl}
                  onChange={(event) =>
                    setLessonForm({
                      ...lessonForm,
                      videoUrl: event.target.value,
                    })
                  }
                  className={fieldClass}
                />
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <input
                    required
                    placeholder="Section name"
                    value={lessonForm.section}
                    onChange={(event) =>
                      setLessonForm({
                        ...lessonForm,
                        section: event.target.value,
                      })
                    }
                    className={fieldClass}
                  />
                  <input
                    required
                    type="number"
                    min="1"
                    placeholder="Duration (minutes)"
                    value={lessonForm.duration}
                    onChange={(event) =>
                      setLessonForm({
                        ...lessonForm,
                        duration: event.target.value,
                      })
                    }
                    className={fieldClass}
                  />
                </div>
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={lessonForm.isPreview}
                    onChange={(event) =>
                      setLessonForm({
                        ...lessonForm,
                        isPreview: event.target.checked,
                      })
                    }
                  />{" "}
                  Allow free preview
                </label>
                <button
                  type="submit"
                  disabled={!selectedCourseId || creatingLesson}
                  className="w-full rounded-lg bg-[#49BBBD] py-3 font-semibold text-white disabled:opacity-50"
                >
                  {creatingLesson ? "Adding lesson..." : "Add lesson"}
                </button>
              </form>

              {curriculumPending && selectedCourseId && (
                <p className="py-5 text-sm text-muted-foreground">
                  Loading curriculum...
                </p>
              )}
              {curriculumError && (
                <p role="alert" className="py-5 text-sm text-red-600">
                  Unable to load this course curriculum.
                </p>
              )}
              {!selectedCourseId && (
                <p className="py-5 text-sm text-muted-foreground">
                  Select a course to manage its lessons.
                </p>
              )}
              {!curriculumPending &&
                !curriculumError &&
                selectedCourseId &&
                sections.length === 0 && (
                  <p className="py-5 text-sm text-muted-foreground">
                    No lessons yet. Add the first lesson above.
                  </p>
                )}

              <div className="space-y-5">
                {sections.map((section, sectionIndex) => (
                  <section
                    key={section.name}
                    className="rounded-xl border border-border p-4"
                  >
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                      {editingSectionName === section.name ? (
                        <div className="flex min-w-0 flex-1 flex-wrap gap-2">
                          <input
                            value={newSectionName}
                            onChange={(event) =>
                              setNewSectionName(event.target.value)
                            }
                            className="min-w-0 flex-1 rounded-lg border border-border bg-background px-3 py-2 text-sm"
                            aria-label="New section name"
                          />
                          <button
                            type="button"
                            disabled={renamingSection || !newSectionName.trim()}
                            onClick={() =>
                              renameSection(
                                {
                                  courseId: selectedCourseId,
                                  oldSectionName: section.name,
                                  newSectionName: newSectionName.trim(),
                                },
                                { onSuccess: () => setEditingSectionName("") },
                              )
                            }
                            className="rounded-lg bg-[#49BBBD] px-3 py-2 text-xs font-semibold text-white disabled:opacity-50"
                          >
                            Save
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingSectionName("")}
                            className="rounded-lg border border-border px-3 py-2 text-xs"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <h3 className="font-semibold">
                          {section.name}{" "}
                          <span className="text-xs font-normal text-muted-foreground">
                            ({section.lessons.length} lessons)
                          </span>
                        </h3>
                      )}
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingSectionName(section.name);
                            setNewSectionName(section.name);
                          }}
                          className="text-xs font-semibold text-[#159b9d]"
                        >
                          Rename
                        </button>
                        <button
                          type="button"
                          disabled={reorderingSections || sectionIndex === 0}
                          onClick={() =>
                            moveSection(sections, sectionIndex, -1)
                          }
                          className="rounded border border-border px-2 py-1 text-xs disabled:opacity-30"
                          aria-label="Move section up"
                        >
                          ↑
                        </button>
                        <button
                          type="button"
                          disabled={
                            reorderingSections ||
                            sectionIndex === sections.length - 1
                          }
                          onClick={() => moveSection(sections, sectionIndex, 1)}
                          className="rounded border border-border px-2 py-1 text-xs disabled:opacity-30"
                          aria-label="Move section down"
                        >
                          ↓
                        </button>
                      </div>
                    </div>
                    <div className="space-y-2">
                      {section.lessons.map((lesson, lessonIndex) => (
                        <div
                          key={lesson.id}
                          className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3 text-sm"
                        >
                          {editingLessonId === lesson.id ? (
                            <div className="min-w-0 flex-1 space-y-3">
                              {editingLessonPending ? (
                                <p className="text-xs text-muted-foreground">
                                  Loading lesson details...
                                </p>
                              ) : editingLessonError ? (
                                <p role="alert" className="text-xs text-red-600">
                                  Unable to load lesson details. Cancel and try again.
                                </p>
                              ) : editingLesson?._id === lesson.id ? (
                                <>
                                  <label className="block text-xs font-medium">
                                    Lesson title
                                    <input
                                      required
                                      value={editingLessonForm.title}
                                      onChange={(event) =>
                                        setEditingLessonForm({ ...editingLessonForm, title: event.target.value })
                                      }
                                      className={fieldClass}
                                    />
                                  </label>
                                  <label className="block text-xs font-medium">
                                    Description
                                    <textarea
                                      required
                                      rows={2}
                                      value={editingLessonForm.description}
                                      onChange={(event) =>
                                        setEditingLessonForm({ ...editingLessonForm, description: event.target.value })
                                      }
                                      className={fieldClass}
                                    />
                                  </label>
                                  <label className="block text-xs font-medium">
                                    Video URL
                                    <input
                                      required
                                      type="url"
                                      value={editingLessonForm.videoUrl}
                                      onChange={(event) =>
                                        setEditingLessonForm({ ...editingLessonForm, videoUrl: event.target.value })
                                      }
                                      className={fieldClass}
                                    />
                                  </label>
                                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                    <label className="block text-xs font-medium">
                                      Section
                                      <input
                                        required
                                        value={editingLessonForm.section}
                                        onChange={(event) =>
                                          setEditingLessonForm({ ...editingLessonForm, section: event.target.value })
                                        }
                                        className={fieldClass}
                                      />
                                    </label>
                                    <label className="block text-xs font-medium">
                                      Duration (minutes)
                                      <input
                                        required
                                        type="number"
                                        min="1"
                                        step="1"
                                        value={editingLessonForm.duration}
                                        onChange={(event) =>
                                          setEditingLessonForm({ ...editingLessonForm, duration: event.target.value })
                                        }
                                        className={fieldClass}
                                      />
                                    </label>
                                  </div>
                                  <label className="flex items-center gap-2 text-xs">
                                    <input
                                      type="checkbox"
                                      checked={editingLessonForm.isPreview}
                                      onChange={(event) =>
                                        setEditingLessonForm({ ...editingLessonForm, isPreview: event.target.checked })
                                      }
                                    />
                                    Allow free preview
                                  </label>
                                </>
                              ) : null}
                              <div className="flex justify-end gap-2">
                                <button
                                  type="button"
                                  disabled={updatingLesson || editingLessonPending || !editingLesson || editingLesson._id !== lesson.id}
                                  onClick={() => handleSaveLesson(lesson.id)}
                                  className="rounded-lg bg-[#49BBBD] px-3 py-2 text-xs font-semibold text-white disabled:opacity-50"
                                >
                                  {updatingLesson ? "Saving..." : "Save"}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setEditingLessonId("")}
                                  className="rounded-lg border border-border px-3 py-2 text-xs"
                                >
                                  Cancel
                                </button>
                              </div>
                            </div>
                          ) : (
                            <div className="min-w-0 flex-1">
                              <p className="font-medium">{lesson.title}</p>
                              <p className="mt-1 text-xs text-muted-foreground">
                                {lesson.duration} min{" "}
                                {lesson.isPreview ? "· Free preview" : ""}
                              </p>
                            </div>
                          )}
                          {editingLessonId !== lesson.id && (
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                disabled={
                                  reorderingLessons || lessonIndex === 0
                                }
                                onClick={() =>
                                  moveLesson(section, lessonIndex, -1)
                                }
                                className="rounded border border-border px-2 py-1 text-xs disabled:opacity-30"
                                aria-label="Move lesson up"
                              >
                                ↑
                              </button>
                              <button
                                type="button"
                                disabled={
                                  reorderingLessons ||
                                  lessonIndex === section.lessons.length - 1
                                }
                                onClick={() =>
                                  moveLesson(section, lessonIndex, 1)
                                }
                                className="rounded border border-border px-2 py-1 text-xs disabled:opacity-30"
                                aria-label="Move lesson down"
                              >
                                ↓
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingLessonId(lesson.id);
                                  setEditingLessonForm({
                                    title: lesson.title,
                                    description: "",
                                    videoUrl: "",
                                    duration: String(lesson.duration),
                                    section: section.name,
                                    isPreview: lesson.isPreview,
                                  });
                                }}
                                className="text-xs font-semibold text-[#159b9d]"
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                disabled={deletingLesson}
                                onClick={() => {
                                  if (
                                    window.confirm(
                                      `Delete lesson "${lesson.title}"?`,
                                    )
                                  )
                                    deleteLesson({
                                      courseId: selectedCourseId,
                                      lessonId: lesson.id,
                                    });
                                }}
                                className="text-xs font-semibold text-red-600 disabled:opacity-50"
                              >
                                Delete
                              </button>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
