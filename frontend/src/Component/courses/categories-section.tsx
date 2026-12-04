import { Link } from "react-router-dom";
import {
  BookOpen,
  BriefcaseBusiness,
  Camera,
  Code2,
  GraduationCap,
  Megaphone,
  Palette,
  MessageSquare,
} from "lucide-react";
import { createElement, type ElementType } from "react";
import { useCategories } from "../../features/Categories/useCategories";
import type { Category } from "../../services/ApiCategories";

const categoryIcons: Record<string, ElementType> = {
  design: Palette,
  development: Code2,
  programming: Code2,
  business: BriefcaseBusiness,
  marketing: Megaphone,
  photography: Camera,
  communication: MessageSquare,
  education: GraduationCap,
};

function getCategoryIcon(name: string): ElementType {
  return categoryIcons[name.trim().toLowerCase()] ?? BookOpen;
}

function CategoryCard({
  category,
  featured = false,
}: {
  category: Category;
  featured?: boolean;
}) {
  const icon = getCategoryIcon(category.name);

  return (
    <Link
      to={`/courses?category=${encodeURIComponent(category._id)}`}
      className={`block rounded-xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#49BBBD] focus-visible:ring-offset-2 ${
        featured
          ? "bg-[#49BBBD] text-white"
          : "bg-[#F7F7F7] text-foreground hover:bg-[#E8F5F5]"
      }`}
    >
      <div
        className={`mb-4 flex h-12 w-12 items-center justify-center rounded-lg ${
          featured ? "bg-white/20" : "bg-white shadow-sm"
        }`}
      >
        {createElement(icon, {
          "aria-hidden": true,
          className: `h-6 w-6 ${featured ? "text-white" : "text-[#49BBBD]"}`,
        })}
      </div>

      <h3 className="mb-2 text-lg font-semibold">{category.name}</h3>

      {category.description ? (
        <p
          className={`text-sm leading-relaxed ${
            featured ? "text-white/80" : "text-muted-foreground"
          }`}
        >
          {category.description}
        </p>
      ) : (
        <p
          className={`text-sm leading-relaxed ${
            featured ? "text-white/80" : "text-muted-foreground"
          }`}
        >
          Explore courses in {category.name}.
        </p>
      )}
    </Link>
  );
}

export function CategoriesSection() {
  const { data: categories = [], isPending, isError, error } = useCategories();

  // Show only root categories; selecting one also includes its descendants
  // through the backend course-category filter.
  const rootCategories = categories.filter(
    (category) => category.parentCategory === null,
  );

  return (
    <section className="py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-8 text-3xl font-bold text-foreground lg:text-2xl sm:text-4xl text-center">
          Choose your favourite course from top categories
        </h2>

        {isPending ? (
          <p className="py-12 text-center text-muted-foreground">
            Loading categories...
          </p>
        ) : isError ? (
          <p role="alert" className="py-12 text-center text-red-600">
            Unable to load categories.{" "}
            {error instanceof Error ? error.message : "Please try again later."}
          </p>
        ) : rootCategories.length === 0 ? (
          <p className="py-12 text-center text-muted-foreground">
            No categories are available yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {rootCategories.map((category, index) => (
              <CategoryCard
                key={category._id}
                category={category}
                featured={index === 0}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
