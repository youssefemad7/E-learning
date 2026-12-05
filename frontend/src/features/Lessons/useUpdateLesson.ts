import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  updateLesson as updateLessonApi,
  type UpdateLessonPayload,
} from "../../services/ApiLessons";
import { toast } from "react-hot-toast";

export function useUpdateLesson() {
  const queryClient = useQueryClient();

  const {
    mutate: update,
    isPending,
    isError,
    error,
  } = useMutation({
    mutationFn: ({
      payload,
      courseId,
      lessonId,
    }: {
      payload: UpdateLessonPayload;
      courseId: string;
      lessonId: string;
    }) => updateLessonApi(courseId, lessonId, payload),

    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["lessons", "curriculum", variables.courseId],
      });

      // Lesson changes may move a published course back to pending review.
      queryClient.invalidateQueries({ queryKey: ["courses"] });

      queryClient.invalidateQueries({
        queryKey: ["lessons", "detail", variables.lessonId],
      });

      toast.success("Lesson updated successfully.");
    },

    onError: (err) => {
      console.error("Failed to update lesson:", err);
      toast.error("Failed to update lesson. Please try again later.");
    },
  });

  return { update, isPending, isError, error };
}
