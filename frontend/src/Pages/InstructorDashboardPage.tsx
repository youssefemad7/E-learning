import { useEffect, useState } from "react";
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
import type { CreateCoursePayload, CourseLevel } from "../services/ApiCourses";

type CategoryNode = { _id: string; name: string; children?: CategoryNode[] };
function flatten(nodes: CategoryNode[]): CategoryNode[] {
  return nodes.flatMap((node) => [node, ...flatten(node.children ?? [])]);
}

export default function InstructorDashboardPage() {
  const { data: courses = [], isPending } = useCourses({ coursePerPage: 50 });
  const { data: tree = [] } = useCategoryTree();
  const categories = flatten(tree as CategoryNode[]);
  const { create: createCourse, isPending: creatingCourse } = useCreateCourse();
  const { update: updateCourse } = useUpdateCourse();
  const { remove: deleteCourse } = useDeleteCourse();
  const { submitForReview } = useSubmitCourseForReview();
  const { unpublish } = useUnpublishCourse();
  const [selectedCourseId, setSelectedCourseId] = useState("");
  const { data: curriculum } = useCourseLessons(selectedCourseId);
  const { create: createLesson, isPending: creatingLesson } = useCreateLesson();
  const { deleteLesson } = useDeleteLesson();
  const { update: updateLesson } = useUpdateLesson();

  const [courseForm, setCourseForm] = useState({ title: "", description: "", thumbnail: "", price: "0", level: "beginner" as CourseLevel, category: "", requirements: "", learningOutcomes: "" });
  const [lessonForm, setLessonForm] = useState({ title: "", description: "", videoUrl: "", duration: "10", section: "Getting started", isPreview: false });

  useEffect(() => {
    if (!selectedCourseId && courses.length) setSelectedCourseId(courses[0]._id);
  }, [courses, selectedCourseId]);

  const handleCreateCourse = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const payload: CreateCoursePayload = {
      title: courseForm.title.trim(),
      description: courseForm.description.trim(),
      thumbnail: courseForm.thumbnail.trim(),
      price: Number(courseForm.price),
      level: courseForm.level,
      category: courseForm.category,
      requirements: courseForm.requirements.split("\n").map((value) => value.trim()).filter(Boolean),
      learningOutcomes: courseForm.learningOutcomes.split("\n").map((value) => value.trim()).filter(Boolean),
    };
    createCourse(payload, { onSuccess: () => setCourseForm({ title: "", description: "", thumbnail: "", price: "0", level: "beginner", category: "", requirements: "", learningOutcomes: "" }) });
  };

  const handleCreateLesson = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedCourseId) return;
    createLesson({ courseId: selectedCourseId, payload: { ...lessonForm, duration: Number(lessonForm.duration) } }, { onSuccess: () => setLessonForm({ title: "", description: "", videoUrl: "", duration: "10", section: "Getting started", isPreview: false }) });
  };

  const handleEditCourse = (courseId: string, currentTitle: string, currentDescription: string) => {
    const title = window.prompt("Update course title", currentTitle);
    if (title === null || !title.trim()) return;
    const description = window.prompt("Update course description", currentDescription);
    if (description === null || !description.trim()) return;
    updateCourse({ id: courseId, payload: { title: title.trim(), description: description.trim() } });
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8"><p className="text-sm text-[#159b9d] font-semibold">Instructor workspace</p><h1 className="text-3xl font-bold text-[#2D3E50] mt-1">Manage your courses</h1><p className="text-muted-foreground mt-2">Create course content, manage lessons, and submit courses for admin review.</p></div>
          <div className="grid lg:grid-cols-[1fr_1.2fr] gap-8 items-start">
            <section className="rounded-2xl border border-border bg-card p-6">
              <h2 className="text-xl font-bold mb-5">Create a course</h2>
              <form onSubmit={handleCreateCourse} className="space-y-4">
                <label className="block text-sm font-medium">Title<input required value={courseForm.title} onChange={(e) => setCourseForm({ ...courseForm, title: e.target.value })} className="mt-1 w-full rounded-lg border border-border bg-background p-3" /></label>
                <label className="block text-sm font-medium">Description<textarea required rows={3} value={courseForm.description} onChange={(e) => setCourseForm({ ...courseForm, description: e.target.value })} className="mt-1 w-full rounded-lg border border-border bg-background p-3" /></label>
                <label className="block text-sm font-medium">Thumbnail URL<input required type="url" value={courseForm.thumbnail} onChange={(e) => setCourseForm({ ...courseForm, thumbnail: e.target.value })} className="mt-1 w-full rounded-lg border border-border bg-background p-3" /></label>
                <div className="grid grid-cols-2 gap-3">
                  <label className="block text-sm font-medium">Price (EGP)<input required min="0" type="number" value={courseForm.price} onChange={(e) => setCourseForm({ ...courseForm, price: e.target.value })} className="mt-1 w-full rounded-lg border border-border bg-background p-3" /></label>
                  <label className="block text-sm font-medium">Level<select value={courseForm.level} onChange={(e) => setCourseForm({ ...courseForm, level: e.target.value as CourseLevel })} className="mt-1 w-full rounded-lg border border-border bg-background p-3"><option value="beginner">Beginner</option><option value="intermediate">Intermediate</option><option value="advanced">Advanced</option></select></label>
                </div>
                <label className="block text-sm font-medium">Category<select required value={courseForm.category} onChange={(e) => setCourseForm({ ...courseForm, category: e.target.value })} className="mt-1 w-full rounded-lg border border-border bg-background p-3"><option value="">Choose category</option>{categories.map((item) => <option key={item._id} value={item._id}>{item.name}</option>)}</select></label>
                <label className="block text-sm font-medium">Requirements <span className="text-muted-foreground font-normal">(one per line)</span><textarea required rows={2} value={courseForm.requirements} onChange={(e) => setCourseForm({ ...courseForm, requirements: e.target.value })} className="mt-1 w-full rounded-lg border border-border bg-background p-3" /></label>
                <label className="block text-sm font-medium">Learning outcomes <span className="text-muted-foreground font-normal">(one per line)</span><textarea required rows={2} value={courseForm.learningOutcomes} onChange={(e) => setCourseForm({ ...courseForm, learningOutcomes: e.target.value })} className="mt-1 w-full rounded-lg border border-border bg-background p-3" /></label>
                <button disabled={creatingCourse} className="w-full rounded-lg bg-[#49BBBD] text-white font-semibold py-3 disabled:opacity-60">{creatingCourse ? "Creating..." : "Create course draft"}</button>
              </form>
            </section>

            <section className="space-y-6">
              <div className="rounded-2xl border border-border bg-card p-6">
                <h2 className="text-xl font-bold mb-4">Your courses</h2>
                {isPending ? <p>Loading courses...</p> : courses.length === 0 ? <p className="text-muted-foreground">You have not created any courses yet.</p> : <div className="space-y-3">{courses.map((course) => <div key={course._id} className={\`rounded-xl border p-4 \${selectedCourseId === course._id ? "border-[#49BBBD] bg-[#49BBBD]/5" : "border-border"}\`}>
                  <div className="flex flex-wrap justify-between gap-3"><button onClick={() => setSelectedCourseId(course._id)} className="text-left flex-1 min-w-0"><span className="font-semibold block">{course.title}</span><span className="text-xs text-muted-foreground capitalize">{course.status.replace("_", " ")}</span></button><span className="text-sm font-semibold">{course.price === 0 ? "Free" : \`EGP \${course.price}\`}</span></div>
                  <div className="flex flex-wrap gap-2 mt-3"><button onClick={() => handleEditCourse(course._id, course.title, course.description)} className="text-xs rounded-md border px-3 py-2">Edit details</button>{(course.status === "draft" || course.status === "rejected") && <button onClick={() => submitForReview(course._id)} className="text-xs rounded-md bg-[#49BBBD] text-white px-3 py-2">Submit for review</button>}{course.status === "published" && <button onClick={() => unpublish(course._id)} className="text-xs rounded-md border px-3 py-2">Unpublish</button>}{course.status !== "published" && <button onClick={() => { if (window.confirm("Delete this course?")) deleteCourse(course._id); }} className="text-xs rounded-md border border-red-200 text-red-600 px-3 py-2">Delete</button>}</div>
                  {course.rejectionReason && <p className="text-xs text-red-600 mt-2">Review feedback: {course.rejectionReason}</p>}
                </div>)}</div>}
              </div>
              <div className="rounded-2xl border border-border bg-card p-6">
                <h2 className="text-xl font-bold mb-4">Manage lessons</h2>
                <label className="block text-sm font-medium mb-4">Select course<select value={selectedCourseId} onChange={(e) => setSelectedCourseId(e.target.value)} className="mt-1 w-full rounded-lg border border-border bg-background p-3"><option value="">Choose course</option>{courses.map((course) => <option key={course._id} value={course._id}>{course.title}</option>)}</select></label>
                <form onSubmit={handleCreateLesson} className="space-y-3 border-b border-border pb-5 mb-5">
                  <h3 className="font-semibold">Add lesson</h3>
                  <input required placeholder="Lesson title" value={lessonForm.title} onChange={(e) => setLessonForm({ ...lessonForm, title: e.target.value })} className="w-full rounded-lg border border-border bg-background p-3" />
                  <textarea required placeholder="Lesson description" value={lessonForm.description} onChange={(e) => setLessonForm({ ...lessonForm, description: e.target.value })} className="w-full rounded-lg border border-border bg-background p-3" />
                  <input required type="url" placeholder="Video URL" value={lessonForm.videoUrl} onChange={(e) => setLessonForm({ ...lessonForm, videoUrl: e.target.value })} className="w-full rounded-lg border border-border bg-background p-3" />
                  <div className="grid grid-cols-2 gap-3"><input required placeholder="Section name" value={lessonForm.section} onChange={(e) => setLessonForm({ ...lessonForm, section: e.target.value })} className="w-full rounded-lg border border-border bg-background p-3" /><input required type="number" min="1" placeholder="Duration (minutes)" value={lessonForm.duration} onChange={(e) => setLessonForm({ ...lessonForm, duration: e.target.value })} className="w-full rounded-lg border border-border bg-background p-3" /></div>
                  <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={lessonForm.isPreview} onChange={(e) => setLessonForm({ ...lessonForm, isPreview: e.target.checked })} /> Allow free preview</label>
                  <button disabled={!selectedCourseId || creatingLesson} className="w-full rounded-lg bg-[#49BBBD] text-white py-3 font-semibold disabled:opacity-50">{creatingLesson ? "Adding..." : "Add lesson"}</button>
                </form>
                {curriculum?.sections.map((section) => <div key={section.name} className="mb-4"><h3 className="font-semibold mb-2">{section.name}</h3>{section.lessons.map((lesson) => <div key={lesson.id} className="flex justify-between items-center gap-3 py-2 border-t border-border text-sm"><span>{lesson.title}</span><div className="flex gap-3"><button onClick={() => { const title = window.prompt("Update lesson title", lesson.title); if (title?.trim()) updateLesson({ courseId: selectedCourseId, lessonId: lesson.id, payload: { title: title.trim() } }); }} className="text-xs text-[#159b9d]">Edit</button><button onClick={() => { if (window.confirm("Delete this lesson?")) deleteLesson({ courseId: selectedCourseId, lessonId: lesson.id }); }} className="text-xs text-red-600">Delete</button></div></div>)}</div>)}
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
