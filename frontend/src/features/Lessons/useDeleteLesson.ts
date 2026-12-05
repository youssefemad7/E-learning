import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteLesson as deleteLessonApi } from "../../services/ApiLessons";
import { toast } from "react-hot-toast";

export function useDeleteLesson() {
  const queryClient = useQueryClient();

  const {
    mutate: deleteLesson,
    isPending,
    isError,
    error,
  } = useMutation({
    mutationFn: ({
      courseId,
      lessonId,
    }: {
      courseId: string;
      lessonId: string;
    }) => deleteLessonApi(courseId, lessonId),

    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["lessons", "curriculum", variables.courseId],
      });

      // Lesson changes may move a published course back to pending review.
      queryClient.invalidateQueries({ queryKey: ["courses"] });
      toast.success("Lesson deleted successfully.");

      queryClient.removeQueries({
        queryKey: ["lessons", "detail", variables.lessonId],
      });
    },

    onError: (err) => {
      console.error("Failed to delete lesson:", err);
      toast.error("Failed to delete lesson. Please try again later.");
    },
  });

  return { deleteLesson, isPending, isError, error };
}
