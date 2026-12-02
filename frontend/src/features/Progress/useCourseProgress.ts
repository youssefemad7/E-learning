import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { getCourseProgress as getCourseProgressApi } from "../../services/ApiProgress";
import { toast } from "react-hot-toast";

export function useCourseProgress(courseId: string) {
  const { refetch, isPending, isError, error, data } = useQuery({
    queryKey: ["progress", "course", courseId],
    queryFn: () => getCourseProgressApi(courseId),
    enabled: Boolean(courseId),
  });

  useEffect(() => {
    if (isError) {
      console.error("Failed to get course progress:", error);
      toast.error("Failed to get course progress. Please try again later.");
    }
  }, [isError, error]);

  return { refetch, isPending, isError, error, data };
}
