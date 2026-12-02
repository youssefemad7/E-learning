const paragraphs = [
  "Online learning gives students the flexibility to build new skills around their own schedules. That flexibility works best when a course is easy to navigate and each lesson has a clear purpose.",
  "Start by choosing one learning goal. Break it into smaller topics, then work through the lessons in a steady order. Short, focused study sessions can make a large subject feel more manageable.",
  "For instructors, a clear curriculum is just as important. Group related lessons into sections, explain what students should learn, and keep the path through the course consistent.",
  "Learning is a process rather than a race. Revisit difficult ideas, practice what you have learned, and use your completed lessons as a simple way to see how far you have come.",
];

const tags = ["Online learning", "Study habits", "Course design"];

export function BlogDetails() {
  return (
    <article className="py-10 lg:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-5 flex flex-wrap items-center gap-2 text-sm text-[#696984]">
          <span className="font-semibold text-[#159b9d]">Learning guide</span>
          <span aria-hidden="true">•</span>
          <span>Editorial preview</span>
        </div>

        <h1 className="text-3xl font-bold leading-tight text-[#2F327D] sm:text-4xl">
          Build a Consistent Online Learning Routine
        </h1>

        <p className="mt-5 text-lg leading-relaxed text-[#696984]">
          A practical approach to setting goals, organizing lessons, and making steady progress
          through online courses.
        </p>

        <div className="mt-8 space-y-5 text-sm leading-8 text-[#696984] sm:text-base">
          {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span key={tag} className="rounded-full bg-[#49BBBD]/15 px-4 py-2 text-sm font-medium text-[#2D3E50]">
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-10 border-t border-gray-200 pt-6">
          <p className="text-sm font-semibold text-[#2F327D]">About this section</p>
          <p className="mt-2 text-sm leading-relaxed text-[#696984]">
            Blog content is currently a front-end editorial preview. Articles are static sample
            content and are not fetched from or saved to the backend.
          </p>
        </div>
      </div>
    </article>
  );
}
