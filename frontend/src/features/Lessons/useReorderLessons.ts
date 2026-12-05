import { useMutation, useQueryClient } from "@tanstack/react-query";
import { reorderLessons as reorderLessonsApi } from "../../services/ApiLessons";
import { toast } from "react-hot-toast";

export function useReorderLessons() {
  const queryClient = useQueryClient();

  const {
    mutate: reorder,
    isPending,
    isError,
    error,
  } = useMutation({
    mutationFn: ({
      courseId,
      sectionName,
      lessonIds,
    }: {
      courseId: string;
      sectionName: string;
      lessonIds: string[];
    }) => reorderLessonsApi(courseId, sectionName, lessonIds),

    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["lessons", "curriculum", variables.courseId],
      });

      // Lesson changes may move a published course back to pending review.
      queryClient.invalidateQueries({ queryKey: ["courses"] });

      toast.success("Lessons reordered successfully.");
    },

    onError: (err) => {
      console.error("Failed to reorder lessons:", err);
      toast.error("Failed to reorder lessons. Please try again later.");
    },
  });

  return { reorder, isPending, isError, error };
}
