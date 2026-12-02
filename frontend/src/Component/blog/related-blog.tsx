import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const posts = [
  {
    id: "classroom",
    title: "Create a Better Online Classroom",
    excerpt: "Organize your material into clear lessons and give students a path they can follow.",
    category: "Teaching tips",
    image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&h=520&fit=crop",
  },
  {
    id: "routine",
    title: "Build a Consistent Learning Routine",
    excerpt: "Set realistic goals, make time for practice, and use progress to stay motivated.",
    category: "Student guide",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=520&fit=crop",
  },
  {
    id: "curriculum",
    title: "Plan a Course Students Can Navigate",
    excerpt: "A well-structured curriculum makes it easier to understand what comes next.",
    category: "Course design",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&h=520&fit=crop",
  },
];

export function RelatedBlog() {
  return (
    <section className="bg-[#9dccff34] py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-7 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-[#2F327D]">Featured articles</h2>
            <p className="mt-2 text-sm text-[#696984]">More ideas to continue exploring.</p>
          </div>
          <Link to="/blog" className="hidden items-center gap-2 text-sm font-semibold text-[#159b9d] hover:gap-3 sm:inline-flex">
            All articles <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {posts.map((post) => (
            <article key={post.id} className="overflow-hidden rounded-2xl bg-white shadow-sm">
              <div className="aspect-[16/10] overflow-hidden">
                <img src={post.image} alt="" loading="lazy" className="h-full w-full object-cover" />
              </div>
              <div className="p-5">
                <span className="text-xs font-bold uppercase tracking-wide text-[#159b9d]">{post.category}</span>
                <h3 className="mt-2 text-lg font-bold leading-snug text-[#2F327D]">{post.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#696984]">{post.excerpt}</p>
                <Link to="/blogdetail" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#159b9d] hover:gap-3">
                  Read article <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
