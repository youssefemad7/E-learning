import type { Course } from "../../services/ApiCourses";
import type { Category } from "../../services/ApiCategories";
import { CourseCard } from "./CourseCard";

interface CourseGridProps {
  title: string;
  courses: Course[];
  categories: Category[];
  isPending: boolean;
  isError: boolean;
}

export function CourseGrid({
  title,
  courses,
  categories,
  isPending,
  isError,
}: CourseGridProps) {
  const categoryNames = new Map(
    categories.map((category) => [category._id, category.name]),
  );

  return (
    <section className="py-8 lg:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg lg:text-xl font-semibold text-foreground">
            {title}
          </h2>
        </div>

        {isPending && (
          <p className="text-sm text-muted-foreground">Loading courses...</p>
        )}

        {isError && (
          <p className="text-sm text-destructive">
            Courses could not be loaded. Please try again.
          </p>
        )}

        {!isPending && !isError && courses.length === 0 && (
          <p className="text-sm text-muted-foreground">
            No published courses found in this category yet.
          </p>
        )}

        {!isPending && !isError && courses.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {courses.map((course) => (
              <CourseCard
                key={course._id}
                course={course}
                categoryName={categoryNames.get(course.category) ?? "Category"}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
