interface WorkflowCard {
  audience: string;
  title: string;
  description: string;
  steps: string[];
}

const workflows: WorkflowCard[] = [
  {
    audience: "For students",
    title: "Learn with a clear path",
    description: "Find a published course, enroll, study its lessons, and follow your completion progress.",
    steps: ["Browse courses", "Study lessons", "Track progress"],
  },
  {
    audience: "For instructors",
    title: "Build and manage courses",
    description: "Create course drafts, arrange the curriculum, and submit courses for administrator review.",
    steps: ["Create a course", "Organize lessons", "Submit for review"],
  },
  {
    audience: "For administrators",
    title: "Keep the catalog organized",
    description: "Review course submissions, manage categories, and inspect registered accounts.",
    steps: ["Review courses", "Manage categories", "View users"],
  },
];

export function Testimonials() {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-wide text-[#159b9d]">One platform, clear workflows</span>
          <h2 className="mt-2 text-3xl font-bold text-[#2F327D] md:text-4xl">Designed for every role</h2>
          <p className="mt-4 leading-relaxed text-[#696984]">
            Each account type has a focused workflow, backed by the platform's course and learning APIs.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {workflows.map((workflow) => (
            <article key={workflow.audience} className="rounded-2xl border border-gray-100 bg-[#F7F8FC] p-6 shadow-sm">
              <p className="text-sm font-semibold text-[#159b9d]">{workflow.audience}</p>
              <h3 className="mt-2 text-xl font-bold text-[#2F327D]">{workflow.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#696984]">{workflow.description}</p>
              <ul className="mt-5 space-y-2">
                {workflow.steps.map((step) => (
                  <li key={step} className="flex items-center gap-2 text-sm text-[#2D3E50]">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#49BBBD]" />
                    {step}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
