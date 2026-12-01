import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { findAllLessons as findAllLessonsApi } from "../../services/ApiLessons";
import { toast } from "react-hot-toast";

export function useCourseLessons(courseId: string) {
  const { refetch, isPending, isError, error, data } = useQuery({
    queryKey: ["lessons", "curriculum", courseId],
    queryFn: () => findAllLessonsApi(courseId),
    enabled: Boolean(courseId),
  });

  useEffect(() => {
    if (isError) {
      console.error("Failed to fetch lessons:", error);
      toast.error("Failed to get lessons. Please try again later.");
    }
  }, [isError, error]);

  return { refetch, isPending, isError, error, data };
}
