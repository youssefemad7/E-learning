interface Highlight {
  title: string;
  description: string;
}

const highlights: Highlight[] = [
  { title: "Discover courses", description: "Explore published courses and find a topic that matches your goals." },
  { title: "Learn step by step", description: "Open course lessons and continue learning at your own pace." },
  { title: "Track your progress", description: "Mark lessons complete and keep track of what you have finished." },
  { title: "Teach on TOTC", description: "Create courses, organize lessons, and submit your work for review." },
];

export function Success() {
  return (
    <section className="px-4 py-12 sm:px-6 md:py-20 lg:px-8">
      <div className="mx-auto mb-12 max-w-4xl text-center">
        <h2 className="mb-5 text-3xl font-bold sm:text-4xl">Learning that moves with you</h2>
        <p className="mx-auto max-w-2xl leading-relaxed text-gray-500">
          TOTC brings course discovery, structured lessons, and learning progress together in one place.
        </p>
      </div>
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {highlights.map((item, index) => (
          <article key={item.title} className="rounded-2xl border border-gray-100 bg-white p-6 text-center shadow-sm">
            <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#49BBBD]/15 font-bold text-[#159b9d]">{index + 1}</span>
            <h3 className="mb-2 font-semibold text-[#2D3E50]">{item.title}</h3>
            <p className="text-sm leading-relaxed text-gray-500">{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
