import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { findOneLesson as findOneLessonApi } from "../../services/ApiLessons";
import { toast } from "react-hot-toast";

export function useLesson(lessonId: string) {
  const { refetch, isPending, isError, error, data } = useQuery({
    queryKey: ["lessons", "detail", lessonId],
    queryFn: () => findOneLessonApi(lessonId),
    enabled: Boolean(lessonId),
  });

  useEffect(() => {
    if (isError) {
      console.error("Failed to fetch lesson:", error);
      toast.error("Failed to get lesson. Please try again later.");
    }
  }, [isError, error]);

  return { refetch, isPending, isError, error, data };
}
