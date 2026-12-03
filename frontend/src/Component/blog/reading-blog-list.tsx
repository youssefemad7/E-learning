const topics = [
  {
    name: "Learning strategies",
    description: "Build useful study habits and stay consistent.",
    image: "https://images.unsplash.com/photo-1456324504439-367cee3b3c32?w=700&h=500&fit=crop",
  },
  {
    name: "Web development",
    description: "Explore tools and ideas from the world of development.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=700&h=500&fit=crop",
  },
  {
    name: "Design",
    description: "Discover principles behind clear digital experiences.",
    image: "https://images.unsplash.com/photo-1559028012-481c04fa702d?w=700&h=500&fit=crop",
  },
  {
    name: "Teaching online",
    description: "Create structured and engaging learning experiences.",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=700&h=500&fit=crop",
  },
];

export function ReadingBlogList() {
  return (
    <section className="py-10 md:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-[#2F327D]">Explore topics</h2>
          <p className="mt-2 text-sm text-[#696984]">
            Browse a few themes covered in the TOTC editorial section.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {topics.map((topic) => (
            <article key={topic.name} className="group relative min-h-56 overflow-hidden rounded-2xl">
              <img
                src={topic.image}
                alt=""
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#17182f]/90 via-[#17182f]/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <h3 className="text-lg font-bold">{topic.name}</h3>
                <p className="mt-1 text-sm leading-relaxed text-white/85">{topic.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
