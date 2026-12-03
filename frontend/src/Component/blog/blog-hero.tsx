import { Link } from "react-router-dom";

export function BlogHero() {
  return (
    <section className="bg-[#9dccff56] py-12 md:py-16 lg:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#159b9d]">
            TOTC Journal
          </p>
          <h1 className="mt-4 text-3xl font-bold leading-tight text-[#2F327D] sm:text-4xl lg:text-5xl">
            Ideas, guidance, and inspiration for every learner
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#696984] sm:text-base">
            Explore articles about online learning, course planning, and the habits
            that help students and instructors make the most of digital education.
          </p>
          <Link
            to="/courses"
            className="mt-7 inline-flex rounded-full bg-[#49BBBD] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#369fa1]"
          >
            Explore courses
          </Link>
        </div>

        <div className="relative">
          <div className="aspect-[4/3] overflow-hidden rounded-2xl shadow-lg">
            <img
              src="https://images.unsplash.com/photo-1587440871875-191322ee64b0?w=1000&h=750&fit=crop"
              alt="A workspace for learning and writing"
              className="h-full w-full object-cover"
              loading="eager"
            />
          </div>
          <div className="absolute -bottom-5 -left-3 hidden rounded-xl bg-white px-5 py-4 shadow-lg sm:block">
            <p className="text-sm font-bold text-[#2F327D]">Learn something new</p>
            <p className="mt-1 text-xs text-[#696984]">One idea at a time</p>
          </div>
        </div>
      </div>
    </section>
  );
}
