import { FileText, ListChecks, Eye, Send } from "lucide-react";
import type { ElementType } from "react";

interface Tool {
  icon: ElementType;
  label: string;
  color: string;
}

const tools: Tool[] = [
  { icon: FileText, label: "Course details", color: "bg-[#23BDEE]" },
  { icon: ListChecks, label: "Curriculum", color: "bg-[#F48C06]" },
  { icon: Eye, label: "Lesson preview", color: "bg-[#2BD17E]" },
  { icon: Send, label: "Review submission", color: "bg-[#2F327D]" },
];

function ToolIcon({ icon: Icon, label, color }: Tool) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className={`flex h-14 w-14 items-center justify-center rounded-xl ${color}`}>
        <Icon className="h-6 w-6 text-white" />
      </div>
      <p className="text-center text-xs text-[#696984]">{label}</p>
    </div>
  );
}

function InstructorContent() {
  return (
    <div>
      <span className="text-2xl font-medium uppercase tracking-wide text-[#00CBB8]">Instructor workspace</span>
      <h3 className="mb-4 mt-2 text-2xl font-bold text-[#2F327D] md:text-3xl">Manage your courses</h3>
      <p className="mb-8 leading-relaxed text-[#696984]">
        Instructors can create and edit courses, organize sections and lessons, choose preview lessons, and submit courses for administrator review.
      </p>
      <div className="grid grid-cols-4 gap-4">
        {tools.map((tool) => <ToolIcon key={tool.label} {...tool} />)}
      </div>
    </div>
  );
}

function InstructorIllustration() {
  return (
    <div className="rounded-2xl bg-gradient-to-br from-[#E8F5FC] to-[#E8FCF0] p-6">
      <div className="rounded-xl bg-white p-4 shadow-sm">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <p className="font-semibold text-[#2F327D]">Course draft</p>
            <p className="text-xs text-[#696984]">Illustrative instructor workspace</p>
          </div>
          <span className="rounded-full bg-[#F48C06]/15 px-3 py-1 text-xs font-semibold text-[#F48C06]">Draft</span>
        </div>
        {["Course details", "Section 1 · Introduction", "Lesson 1 · Welcome", "Section 2 · Core concepts"].map((item, index) => (
          <div key={item} className="mb-2 flex items-center gap-3 rounded-lg bg-[#F7F8FC] px-3 py-3">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-[#49BBBD]/15 text-xs font-semibold text-[#159b9d]">{index + 1}</span>
            <span className="text-sm text-[#696984]">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProgressIllustration() {
  return (
    <div className="rounded-2xl bg-gradient-to-br from-[#FFF5E8] to-[#E8F5FC] p-8">
      <div className="mx-auto max-w-sm rounded-xl bg-white p-5 shadow-sm">
        <p className="mb-4 font-semibold text-[#2F327D]">Course lessons</p>
        {[
          { title: "Welcome to the course", completed: true },
          { title: "Core concepts", completed: true },
          { title: "Practice lesson", completed: false },
        ].map((lesson) => (
          <div key={lesson.title} className="flex items-center gap-3 border-t border-gray-100 py-3">
            <span className={`h-3 w-3 rounded-full ${lesson.completed ? "bg-[#2BD17E]" : "bg-gray-200"}`} />
            <span className="text-sm text-[#696984]">{lesson.title}</span>
            <span className="ml-auto text-xs text-gray-400">{lesson.completed ? "Completed" : "Not completed"}</span>
          </div>
        ))}
        <p className="mt-3 text-right text-xs text-gray-400">Illustrative progress preview</p>
      </div>
    </div>
  );
}

function StudentProgressContent() {
  return (
    <div>
      <span className="text-xl font-medium uppercase tracking-wide text-[#2F327D]">Student learning</span>
      <h3 className="mb-4 mt-2 text-2xl font-bold text-[#00CBB8] md:text-3xl">Continue where you left off</h3>
      <p className="leading-relaxed text-[#696984]">
        Students can access their enrolled courses, open lessons, mark lessons complete or incomplete, and return later with their progress saved.
      </p>
    </div>
  );
}

export function ClassManagement() {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-6xl space-y-20 px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <InstructorContent />
          <InstructorIllustration />
        </div>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="order-2 lg:order-1"><ProgressIllustration /></div>
          <div className="order-1 lg:order-2"><StudentProgressContent /></div>
        </div>
      </div>
    </section>
  );
}
