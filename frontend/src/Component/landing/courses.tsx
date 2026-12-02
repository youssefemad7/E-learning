import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useCourses } from "../../features/Courses/useCourses";
import { useCategoryTree } from "../../features/Categories/useCategoryTree";

type CategoryNode = { _id: string; name: string; children?: CategoryNode[] };
function flattenCategories(nodes: CategoryNode[]): CategoryNode[] {
  return nodes.flatMap((node) => [node, ...flattenCategories(node.children ?? [])]);
}

export function Courses() {
  const [activeCategory, setActiveCategory] = useState("all");
  const { data: courses = [], isPending, isError } = useCourses({ coursePerPage: 6 });
  const { data: categoryTree = [] } = useCategoryTree();
  const categories = useMemo(() => flattenCategories(categoryTree as CategoryNode[]), [categoryTree]);
  const visibleCourses = activeCategory === "all"
    ? courses
    : courses.filter((course) => course.category === activeCategory);

  return (
    <section className="bg-[#F7F8FC] py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-[#2F327D] md:text-4xl">Explore Courses</h2>
          <p className="mx-auto max-w-2xl text-[#696984]">Discover published courses and choose the next skill you want to build.</p>
        </div>

        <div className="mb-10 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={() => setActiveCategory("all")} aria-pressed={activeCategory === "all"} className={`rounded-full px-5 py-2.5 text-sm font-medium transition ${activeCategory === "all" ? "bg-[#00CBB8] text-white shadow-md" : "bg-white text-[#696984] hover:bg-[#23BDEE]/10"}`}>All courses</button>
          {categories.map((category) => (
            <button key={category._id} type="button" onClick={() => setActiveCategory(category._id)} aria-pressed={activeCategory === category._id} className={`rounded-full px-5 py-2.5 text-sm font-medium transition ${activeCategory === category._id ? "bg-[#00CBB8] text-white shadow-md" : "bg-white text-[#696984] hover:bg-[#23BDEE]/10"}`}>
              {category.name}
            </button>
          ))}
        </div>

        {isPending ? (
          <p className="py-12 text-center text-[#696984]">Loading courses...</p>
        ) : isError ? (
          <p role="alert" className="py-12 text-center text-red-600">Courses are temporarily unavailable. Please try again later.</p>
        ) : visibleCourses.length === 0 ? (
          <p className="py-12 text-center text-[#696984]">No published courses are available in this category yet.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleCourses.map((course) => (
              <Link key={course._id} to={`/courses/${course.slug}`} className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="flex h-48 items-center justify-center overflow-hidden bg-gradient-to-br from-[#23BDEE] to-[#2F327D]">
                  {course.thumbnail ? <img src={course.thumbnail} alt={course.title} loading="lazy" className="h-full w-full object-cover transition-transform group-hover:scale-105" /> : <span className="text-lg font-semibold text-white">Course preview</span>}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-3 flex items-center justify-between gap-3 text-xs text-[#696984]">
                    <span className="rounded-full bg-[#23BDEE]/10 px-3 py-1 capitalize text-[#23BDEE]">{course.level}</span>
                    <span className="font-semibold text-[#2F327D]">{course.price === 0 ? "Free" : `EGP ${course.price.toLocaleString("en-EG")}`}</span>
                  </div>
                  <h3 className="mb-2 line-clamp-2 flex-1 text-base font-semibold text-[#2F327D]">{course.title}</h3>
                  <p className="mb-4 line-clamp-2 text-sm text-[#696984]">{course.description}</p>
                  <span className="border-t border-gray-100 pt-4 text-sm font-semibold text-[#159b9d]">View course details →</span>
                </div>
              </Link>
            ))}
          </div>
        )}

        <div className="mt-12 text-center">
          <Link to="/courses" className="inline-flex rounded-full border-2 border-[#23BDEE] px-8 py-3 font-semibold text-[#23BDEE] transition-colors hover:bg-[#23BDEE] hover:text-white">View all courses</Link>
        </div>
      </div>
    </section>
  );
}
