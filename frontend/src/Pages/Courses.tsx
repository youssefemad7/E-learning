import { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Navbar from "../Component/layout/Navbar";
import Footer from "../Component/layout/Footer";
import { useCourses } from "../features/Courses/useCourses";
import { useCategoryTree } from "../features/Categories/useCategoryTree";

type CategoryNode = { _id: string; name: string; children?: CategoryNode[] };
const PAGE_SIZE = 12;

function flattenCategories(nodes: CategoryNode[]): CategoryNode[] {
  return nodes.flatMap((node) => [
    node,
    ...flattenCategories(node.children ?? []),
  ]);
}

export default function Courses() {
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("q") ?? "";
  const category = searchParams.get("category") ?? "";
  const level = searchParams.get("level") ?? "";
  const requestedPage = Number(searchParams.get("page") ?? "1");
  const currentPage =
    Number.isInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;

  const {
    data: courses = [],
    isPending,
    isError,
    error,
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

  const totalPages = Math.max(1, Math.ceil(visibleCourses.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedCourses = visibleCourses.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  const updateParams = (updates: Record<string, string>) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([key, value]) => {
      if (value) next.set(key, value);
      else next.delete(key);
    });
    if ("q" in updates || "category" in updates || "level" in updates)
      next.delete("page");
    setSearchParams(next, { replace: true });
  };

  const clearFilters = () => setSearchParams({}, { replace: true });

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
                type="search"
                value={search}
                onChange={(event) => updateParams({ q: event.target.value })}
                placeholder="Search by course title or topic..."
                className="w-full rounded-xl bg-white text-gray-900 px-5 py-4 outline-none focus:ring-4 focus:ring-white/30"
              />
            </div>
          </div>
        </section>

        <section className="py-10 lg:py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <h2 className="text-2xl font-bold text-[#2D3E50]">
                  Explore courses
                </h2>
                <p className="mt-1 text-muted-foreground">
                  Showing {paginatedCourses.length} of {visibleCourses.length}{" "}
                  matching courses
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <select
                  aria-label="Filter by category"
                  value={category}
                  onChange={(event) =>
                    updateParams({ category: event.target.value })
                  }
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
                  onChange={(event) =>
                    updateParams({ level: event.target.value })
                  }
                  className="rounded-lg border border-border bg-card px-4 py-3"
                >
                  <option value="">All levels</option>
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
                {(search || category || level) && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="rounded-lg border border-border px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-muted"
                  >
                    Clear filters
                  </button>
                )}
              </div>
            </div>

            {isPending && (
              <p className="py-16 text-center text-muted-foreground">
                Loading courses...
              </p>
            )}
            {isError && (
              <div role="alert" className="py-16 text-center text-red-600">
                Unable to load courses.{" "}
                {error instanceof Error
                  ? error.message
                  : "Please try again later."}
              </div>
            )}
            {!isPending && !isError && visibleCourses.length === 0 && (
              <div className="rounded-2xl border border-dashed border-border p-12 text-center">
                <h3 className="text-lg font-semibold">No courses found</h3>
                <p className="mt-2 text-muted-foreground">
                  Try changing your search or filters.
                </p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-4 font-semibold text-[#159b9d]"
                >
                  Clear filters
                </button>
              </div>
            )}

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {!isPending &&
                !isError &&
                paginatedCourses.map((course) => (
                  <Link
                    key={course._id}
                    to={`/courses/${course.slug}`}
                    className="group overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="h-44 overflow-hidden bg-muted">
                      {course.thumbnail ? (
                        <img
                          src={course.thumbnail}
                          alt={course.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform group-hover:scale-105"
                        />
                      ) : (
                        <div className="grid h-full place-items-center text-muted-foreground">
                          Course preview
                        </div>
                      )}
                    </div>
                    <div className="p-5">
                      <div className="mb-3 flex justify-between gap-3 text-xs text-muted-foreground">
                        <span className="capitalize">{course.level}</span>
                        <span>
                          {course.price === 0
                            ? "Free"
                            : `EGP ${course.price.toLocaleString("en-EG")}`}
                        </span>
                      </div>
                      <h3 className="line-clamp-2 min-h-12 font-bold text-[#2D3E50]">
                        {course.title}
                      </h3>
                      <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">
                        {course.description}
                      </p>
                      <span className="mt-4 inline-block text-sm font-semibold text-[#159b9d]">
                        View course →
                      </span>
                    </div>
                  </Link>
                ))}
            </div>

            {!isPending && !isError && totalPages > 1 && (
              <nav
                aria-label="Course pages"
                className="mt-10 flex flex-wrap items-center justify-center gap-2"
              >
                <button
                  type="button"
                  disabled={safePage === 1}
                  onClick={() => updateParams({ page: String(safePage - 1) })}
                  className="rounded-lg border border-border px-4 py-2 text-sm disabled:opacity-40"
                >
                  Previous
                </button>
                {Array.from(
                  { length: totalPages },
                  (_, index) => index + 1,
                ).map((page) => (
                  <button
                    key={page}
                    type="button"
                    aria-current={safePage === page ? "page" : undefined}
                    onClick={() => updateParams({ page: String(page) })}
                    className={`h-10 min-w-10 rounded-lg border px-3 text-sm ${safePage === page ? "border-[#49BBBD] bg-[#49BBBD] text-white" : "border-border hover:bg-muted"}`}
                  >
                    {page}
                  </button>
                ))}
                <button
                  type="button"
                  disabled={safePage === totalPages}
                  onClick={() => updateParams({ page: String(safePage + 1) })}
                  className="rounded-lg border border-border px-4 py-2 text-sm disabled:opacity-40"
                >
                  Next
                </button>
              </nav>
            )}
            <p className="mt-5 text-center text-xs text-muted-foreground">
              Search and page navigation operate on the courses returned by the
              current API request (up to 50 courses).
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
