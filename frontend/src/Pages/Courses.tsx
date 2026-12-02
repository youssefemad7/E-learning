import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../Component/layout/Navbar";
import Footer from "../Component/layout/Footer";
import { useCourses } from "../features/Courses/useCourses";
import { useCategoryTree } from "../features/Categories/useCategoryTree";

type CategoryNode = { _id: string; name: string; children?: CategoryNode[] };
function flattenCategories(nodes: CategoryNode[]): CategoryNode[] {
  return nodes.flatMap((node) => [
    node,
    ...flattenCategories(node.children ?? []),
  ]);
}

export default function Courses() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [level, setLevel] = useState("");
  const {
    data: courses = [],
    isPending,
    isError,
  } = useCourses({
    coursePerPage: 50,
    ...(category ? { category } : {}),
    ...(level
      ? { level: level as "beginner" | "intermediate" | "advanced" }
      : {}),
  });
  const { data: categoryTree = [] } = useCategoryTree();
  const categories = useMemo(
    () => flattenCategories(categoryTree as CategoryNode[]),
    [categoryTree],
  );
  const visibleCourses = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return courses;
    return courses.filter((course) =>
      [course.title, course.description, course.level].some((value) =>
        value?.toLowerCase().includes(query),
      ),
    );
  }, [courses, search]);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        <section className="bg-[#00CBB8] text-white py-14 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="font-semibold mb-3">Learn without limits</p>
            <h1 className="text-3xl lg:text-5xl font-bold max-w-2xl">
              Find the course that moves you forward
            </h1>
            <p className="mt-4 max-w-xl text-white/90">
              Explore published courses and build skills at your own pace.
            </p>
            <div className="mt-8 max-w-2xl">
              <label htmlFor="course-search" className="sr-only">
                Search courses
              </label>
              <input
                id="course-search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search by course title or topic..."
                className="w-full rounded-xl bg-white text-gray-900 px-5 py-4 outline-none focus:ring-4 focus:ring-white/30"
              />
            </div>
          </div>
        </section>
        <section className="py-10 lg:py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
              <div>
                <h2 className="text-2xl font-bold text-[#2D3E50]">
                  Explore courses
                </h2>
                <p className="text-muted-foreground mt-1">
                  {visibleCourses.length} courses available
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <select
                  aria-label="Filter by category"
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  className="rounded-lg border border-border bg-card px-4 py-3"
                >
                  <option value="">All categories</option>
                  {categories.map((item) => (
                    <option key={item._id} value={item._id}>
                      {item.name}
                    </option>
                  ))}
                </select>
                <select
                  aria-label="Filter by level"
                  value={level}
                  onChange={(event) => setLevel(event.target.value)}
                  className="rounded-lg border border-border bg-card px-4 py-3"
                >
                  <option value="">All levels</option>
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              </div>
            </div>
            {isPending && (
              <p className="py-16 text-center text-muted-foreground">
                Loading courses...
              </p>
            )}
            {isError && (
              <p className="py-16 text-center text-red-600">
                Unable to load courses. Please refresh and try again.
              </p>
            )}
            {!isPending && !isError && visibleCourses.length === 0 && (
              <div className="rounded-2xl border border-dashed border-border p-12 text-center">
                <h3 className="font-semibold text-lg">No courses found</h3>
                <p className="text-muted-foreground mt-2">
                  Try changing your search or filters.
                </p>
                <button
                  onClick={() => {
                    setSearch("");
                    setCategory("");
                    setLevel("");
                  }}
                  className="mt-4 text-[#159b9d] font-semibold"
                >
                  Clear filters
                </button>
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {visibleCourses.map((course) => (
                <Link
                  key={course._id}
                  to={`/courses/${course.slug}`}
                  className="group rounded-2xl overflow-hidden border border-border bg-card hover:-translate-y-1 hover:shadow-lg transition-all"
                >
                  <div className="h-44 bg-muted overflow-hidden">
                    {course.thumbnail ? (
                      <img
                        src={course.thumbnail}
                        alt={course.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                    ) : (
                      <div className="h-full flex items-center justify-center text-muted-foreground">
                        Course preview
                      </div>
                    )}
                  </div>
                  <div className="p-5">
                    <div className="flex justify-between gap-3 text-xs text-muted-foreground mb-3">
                      <span className="capitalize">{course.level}</span>
                      <span>
                        {course.price === 0
                          ? "Free"
                          : `EGP ${course.price.toLocaleString("en-EG")}`}
                      </span>
                    </div>
                    <h3 className="font-bold text-[#2D3E50] line-clamp-2 min-h-12">
                      {course.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-2 line-clamp-3">
                      {course.description}
                    </p>
                    <span className="inline-block mt-4 text-[#159b9d] font-semibold text-sm">
                      View course →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
