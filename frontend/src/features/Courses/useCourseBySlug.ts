import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { findBySlug as findBySlugApi } from "../../services/ApiCourses";
import { toast } from "react-hot-toast";

export function useCourseBySlug(slug: string) {
  const { refetch, isPending, isError, error, data } = useQuery({
    queryKey: ["courses", "slug", slug],
    queryFn: () => findBySlugApi(slug),
    enabled: Boolean(slug),
  });

  useEffect(() => {
    if (isError) {
      console.log("ERROR", error);
      toast.error("Failed to get course. Please try again later.");
    }
  }, [isError, error]);

  return { refetch, isPending, isError, error, data };
}
