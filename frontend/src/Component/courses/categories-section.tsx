import {
  Pen,
  MessageSquare,
  Briefcase,
  TrendingUp,
  Camera,
  Theater,
  Building2,
  Code2,
  Folder,
} from "lucide-react";
import type { Category } from "../../services/ApiCategories";

interface CategoriesSectionProps {
  categories: Category[];
  selectedCategoryId: string | null;
  onSelectCategory: (categoryId: string | null) => void;
}

function getCategoryIcon(name: string) {
  const normalizedName = name.toLowerCase();

  if (normalizedName.includes("design")) return Pen;
  if (normalizedName.includes("develop") || normalizedName.includes("program")) return Code2;
  if (normalizedName.includes("communicat")) return MessageSquare;
  if (normalizedName.includes("business")) return Briefcase;
  if (normalizedName.includes("market")) return TrendingUp;
  if (normalizedName.includes("photo")) return Camera;
  if (normalizedName.includes("act")) return Theater;
  if (normalizedName.includes("architect")) return Building2;

  return Folder;
}

function CategoryCard({
  category,
  featured,
  selected,
  onClick,
}: {
  category: Category;
  featured: boolean;
  selected: boolean;
  onClick: () => void;
}) {
  const Icon = getCategoryIcon(category.name);

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`text-left p-6 rounded-xl transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${
        featured || selected
          ? "bg-[#49BBBD] text-white"
          : "bg-[#F7F7F7] text-foreground hover:bg-[#E8F5F5]"
      }`}
    >
      <div
        className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${
          featured || selected ? "bg-white/20" : "bg-white shadow-sm"
        }`}
      >
        <Icon
          className={`h-6 w-6 ${
            featured || selected ? "text-white" : "text-[#49BBBD]"
          }`}
        />
      </div>

      <h3 className="font-semibold text-lg mb-2">{category.name}</h3>

      <p
        className={`text-sm leading-relaxed line-clamp-3 ${
          featured || selected ? "text-white/80" : "text-muted-foreground"
        }`}
      >
        {category.description}
      </p>
    </button>
  );
}

export function CategoriesSection({
  categories,
  selectedCategoryId,
  onSelectCategory,
}: CategoriesSectionProps) {
  return (
    <section className="py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <h2 className="text-xl lg:text-2xl font-semibold text-foreground">
            Choose your favourite course from top categories
          </h2>
          <button
            type="button"
            onClick={() => onSelectCategory(null)}
            className="text-sm font-medium text-[#49BBBD] hover:underline self-start sm:self-auto"
          >
            Show all courses
          </button>
        </div>

        {categories.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No categories are available yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {categories.map((category, index) => (
              <CategoryCard
                key={category._id}
                category={category}
                featured={index === 0 && selectedCategoryId === null}
                selected={selectedCategoryId === category._id}
                onClick={() =>
                  onSelectCategory(
                    selectedCategoryId === category._id ? null : category._id,
                  )
                }
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
