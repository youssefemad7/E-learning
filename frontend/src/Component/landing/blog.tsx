import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const posts = [
  {
    id: "online-classroom",
    category: "Teaching tips",
    title: "Create a Better Online Classroom",
    excerpt: "A few practical ideas for organizing course content and helping students stay focused.",
    image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&h=520&fit=crop",
  },
  {
    id: "online-learning",
    category: "Learning guide",
    title: "Build a Consistent Online Learning Routine",
    excerpt: "Simple ways students can structure lessons, set goals, and keep moving forward.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=520&fit=crop",
  },
  {
    id: "course-planning",
    category: "For instructors",
    title: "Plan a Clear and Helpful Course",
    excerpt: "How a thoughtful curriculum can make a course easier to follow from start to finish.",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&h=520&fit=crop",
  },
];

export function Blog() {
  return (
    <section className="bg-[#F7F8FC] py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="text-sm font-bold uppercase tracking-[0.18em] text-[#00AFA8]">
              From the blog
            </span>
            <h2 className="mt-2 text-3xl font-bold text-[#2F327D] sm:text-4xl">
              Ideas for better learning
            </h2>
            <p className="mt-3 leading-relaxed text-[#696984]">
              A collection of learning and teaching topics to explore.
            </p>
          </div>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 self-start font-semibold text-[#00AFA8] transition hover:gap-3 sm:self-auto"
          >
            Explore the blog <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.id}
              className="group overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={post.image}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <span className="text-xs font-semibold uppercase tracking-wide text-[#00AFA8]">
                  {post.category}
                </span>
                <h3 className="mt-2 text-lg font-bold leading-snug text-[#2F327D]">
                  {post.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#696984]">
                  {post.excerpt}
                </p>
                <Link
                  to="/blogdetail"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#00AFA8] hover:gap-3"
                >
                  Read article <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
