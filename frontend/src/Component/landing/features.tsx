import { BookOpen, Check, Users, Lightbulb, ListChecks } from "lucide-react";

const curriculumItems = [
  { section: "Section 1 · Getting started", lessons: ["Welcome to the course", "Course overview"] },
  { section: "Section 2 · Core concepts", lessons: ["First key concept", "Practice and review"] },
];

function CurriculumMockup() {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-xl">
      <div className="mb-4 flex items-center gap-3 rounded-xl bg-[#2F327D] p-4 text-white">
        <BookOpen className="h-8 w-8 text-[#00CBB8]" />
        <div>
          <p className="font-semibold">Course curriculum</p>
          <p className="text-xs text-white/70">Illustrative preview</p>
        </div>
      </div>
      <div className="space-y-4">
        {curriculumItems.map((section) => (
          <div key={section.section} className="rounded-xl border border-gray-100 p-4">
            <p className="mb-3 text-sm font-semibold text-[#2F327D]">{section.section}</p>
            <div className="space-y-2">
              {section.lessons.map((lesson, index) => (
                <div key={lesson} className="flex items-center gap-3 rounded-lg bg-[#F7F8FC] px-3 py-2.5">
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-[#00CBB8]/15 text-xs font-semibold text-[#159b9d]">{index + 1}</span>
                  <span className="text-sm text-[#696984]">{lesson}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CurriculumContent() {
  const items = [
    "Browse published courses and view their curriculum",
    "Organize lessons into named sections",
    "Allow selected lessons to be previewed",
    "Keep course content organized as it grows",
  ];
  return (
    <div>
      <h3 className="mb-6 text-2xl font-bold text-[#2F327D] md:text-3xl">
        A <span className="text-[#00CBB8]">structured curriculum</span> for focused learning
      </h3>
      <ul className="space-y-4">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-3">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#2BD17E]/20">
              <Check className="h-4 w-4 text-[#2BD17E]" />
            </span>
            <span className="text-[#696984]">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function InstructorToolsIllustration() {
  return (
    <div className="relative flex aspect-square items-center justify-center rounded-2xl bg-gradient-to-br from-[#E8F5FC] to-[#FFF5E8] p-8">
      <div className="grid w-full max-w-xs grid-cols-2 gap-4">
        {["Course details", "Sections", "Lessons", "Review status"].map((label, index) => (
          <div key={label} className="rounded-xl bg-white p-4 shadow-md">
            <span className="mb-3 grid h-9 w-9 place-items-center rounded-lg bg-[#49BBBD]/15 text-sm font-bold text-[#159b9d]">{index + 1}</span>
            <p className="text-sm font-semibold text-[#2F327D]">{label}</p>
          </div>
        ))}
      </div>
      <div className="absolute bottom-4 right-4 rounded-xl bg-white px-4 py-3 text-xs font-semibold text-[#159b9d] shadow-lg">
        Illustrative instructor workspace
      </div>
    </div>
  );
}

function InstructorToolsContent() {
  return (
    <div>
      <h3 className="mb-6 text-2xl font-bold text-[#2F327D] md:text-3xl">
        <span className="text-[#00CBB8]">Tools</span> for instructors
      </h3>
      <p className="mb-6 leading-relaxed text-[#696984]">
        Create course drafts, update course details, add lessons, organize sections, and submit completed courses for administrator review.
      </p>
      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-xl bg-white p-4 shadow-sm">
          <Users className="mb-2 h-8 w-8 text-[#23BDEE]" />
          <p className="font-semibold text-[#2F327D]">Course management</p>
        </div>
        <div className="rounded-xl bg-white p-4 shadow-sm">
          <Lightbulb className="mb-2 h-8 w-8 text-[#F48C06]" />
          <p className="font-semibold text-[#2F327D]">Curriculum tools</p>
        </div>
      </div>
    </div>
  );
}

function ProgressIllustration() {
  return (
    <div className="flex min-h-[220px] items-center justify-center rounded-2xl bg-gradient-to-br from-[#FFF5E8] to-[#E8FCF0] p-8">
      <div className="w-full max-w-md rounded-2xl bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <p className="font-semibold text-[#2F327D]">Your course progress</p>
          <ListChecks className="h-5 w-5 text-[#159b9d]" />
        </div>
        <div className="mb-4 h-2 overflow-hidden rounded-full bg-gray-100">
          <div className="h-full w-2/3 rounded-full bg-[#49BBBD]" />
        </div>
        <div className="space-y-3">
          {["Introduction", "Core concepts", "Final lesson"].map((lesson, index) => (
            <div key={lesson} className="flex items-center gap-3 text-sm">
              <span className={`grid h-6 w-6 place-items-center rounded-full ${index < 2 ? "bg-[#2BD17E]/15 text-[#159b9d]" : "bg-gray-100 text-gray-400"}`}>
                {index < 2 ? <Check className="h-4 w-4" /> : index + 1}
              </span>
              <span className="text-[#696984]">{lesson}</span>
            </div>
          ))}
        </div>
        <p className="mt-4 text-right text-xs text-gray-400">Illustrative progress preview</p>
      </div>
    </div>
  );
}

function ProgressContent() {
  return (
    <div>
      <h3 className="mb-6 text-2xl font-bold text-[#2F327D] md:text-3xl">
        <span className="text-[#00CBB8]">Track</span> your learning progress
      </h3>
      <p className="leading-relaxed text-[#696984]">
        Students can mark lessons as complete, revisit lessons, and update their progress as they move through an enrolled course. Completion is saved to their account.
      </p>
    </div>
  );
}

export function Features() {
  return (
    <section className="bg-[#F7F8FC] py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-bold text-[#2F327D] md:text-4xl">Platform features</h2>
          <p className="mx-auto mt-4 max-w-2xl text-[#696984]">
            A practical set of tools built around the learning workflows currently available on TOTC.
          </p>
        </div>
        <div className="mb-20 grid items-center gap-12 lg:grid-cols-2">
          <CurriculumMockup />
          <CurriculumContent />
        </div>
        <div className="mb-20 grid items-center gap-12 lg:grid-cols-2">
          <div className="order-2 lg:order-1"><InstructorToolsContent /></div>
          <div className="order-1 lg:order-2"><InstructorToolsIllustration /></div>
        </div>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <ProgressIllustration />
          <ProgressContent />
        </div>
      </div>
    </section>
  );
}
