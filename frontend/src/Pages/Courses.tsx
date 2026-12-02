import { useState } from "react";
import { WelcomeSection } from "../Component/courses/welcome-section";
import { CourseGrid } from "../Component/courses/course-grid";
import { CTABanner } from "../Component/courses/cta-banner";
import { CategoriesSection } from "../Component/courses/categories-section";
import Navbar from "../Component/layout/Navbar";
import Footer from "../Component/layout/Footer";
import { useCourses } from "../features/Courses/useCourses";
import { useCategories } from "../features/Categories/useCategories";

const Courses = () => {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(
    null,
  );

  const {
    data: courses = [],
    isPending: isCoursesPending,
    isError: isCoursesError,
  } = useCourses({
    category: selectedCategoryId ?? undefined,
  });

  const {
    data: categories = [],
    isPending: isCategoriesPending,
    isError: isCategoriesError,
  } = useCategories();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1 overflow-x-hidden">
        <WelcomeSection />

        {isCategoriesPending ? (
          <section className="py-12 text-center text-sm text-muted-foreground">
            Loading categories...
          </section>
        ) : isCategoriesError ? (
          <section className="py-12 text-center text-sm text-destructive">
            Categories could not be loaded. Please try again.
          </section>
        ) : (
          <CategoriesSection
            categories={categories}
            selectedCategoryId={selectedCategoryId}
            onSelectCategory={setSelectedCategoryId}
          />
        )}

        <div className="bg-[#9dccff58]">
          <CourseGrid
            title={
              selectedCategoryId
                ? "Courses in selected category"
                : "Explore published courses"
            }
            courses={courses}
            categories={categories}
            isPending={isCoursesPending}
            isError={isCoursesError}
          />
        </div>

        <CTABanner />
      </main>

      <Footer />
    </div>
  );
};

export default Courses;
