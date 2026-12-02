const articles = [
  {
    title: "A simple guide to planning your study week",
    category: "Learning habits",
    description: "Break a large learning goal into manageable sessions and leave room for practice.",
    image: "https://images.unsplash.com/photo-1456324504439-367cee3b3c32?w=700&h=500&fit=crop",
  },
  {
    title: "What makes a course curriculum clear?",
    category: "Course design",
    description: "Use sections, lesson order, and clear outcomes to help learners understand the journey.",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=700&h=500&fit=crop",
  },
  {
    title: "Getting started with modern web development",
    category: "Development",
    description: "A high-level overview of the skills and concepts behind building for the web.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=700&h=500&fit=crop",
  },
  {
    title: "Small ways instructors can support learners",
    category: "Teaching tips",
    description: "Thoughtful course structure and concise explanations can make learning feel approachable.",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=700&h=500&fit=crop",
  },
];

export function MarketingArticles() {
  return (
    <section className="py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-7">
          <h2 className="text-2xl font-bold text-[#2F327D]">More to read</h2>
          <p className="mt-2 text-sm text-[#696984]">
            A static editorial preview of topics that fit the learning platform.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {articles.map((article) => (
            <article key={article.title} className="overflow-hidden rounded-xl border border-gray-100 bg-white">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={article.image} alt="" loading="lazy" className="h-full w-full object-cover" />
              </div>
              <div className="p-4">
                <span className="text-xs font-semibold uppercase tracking-wide text-[#159b9d]">{article.category}</span>
                <h3 className="mt-2 text-base font-bold leading-snug text-[#2F327D]">{article.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#696984]">{article.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
