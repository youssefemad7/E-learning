import { BookOpen } from "lucide-react";
import type { Course } from "../../services/ApiCourses";

interface CourseCardProps {
  course: Course;
  categoryName: string;
}

export function CourseCard({ course, categoryName }: CourseCardProps) {
  return (
    <article className="bg-background rounded-xl overflow-hidden border border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group">
      <div className="relative overflow-hidden h-40">
        <img
          src={course.thumbnail}
          alt={course.title}
          className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
      </div>

      <div className="p-4 flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 min-w-0">
            <div className="w-2 h-2 rounded-full bg-[#49BBBD] shrink-0" />
            <span className="text-xs text-muted-foreground truncate">
              {categoryName}
            </span>
          </div>
          <span className="text-xs text-muted-foreground capitalize shrink-0">
            {course.level}
          </span>
        </div>

        <h3 className="font-semibold text-foreground line-clamp-2 text-sm sm:text-base leading-snug">
          {course.title}
        </h3>

        <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
          {course.description}
        </p>

        <div className="flex items-center justify-between pt-2 border-t border-border mt-1">
          <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
            <BookOpen className="h-3.5 w-3.5" />
            Course
          </span>
          <span className="text-sm font-bold text-[#49BBBD]">
            {course.price === 0 ? "Free" : `${course.price.toLocaleString()} EGP`}
          </span>
        </div>
      </div>
    </article>
  );
}
