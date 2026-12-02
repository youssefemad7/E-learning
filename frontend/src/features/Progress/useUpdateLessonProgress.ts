import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateLessonProgress as updateLessonProgressApi } from "../../services/ApiProgress";
import { toast } from "react-hot-toast";

export function useUpdateLessonProgress() {
  const queryClient = useQueryClient();

  const {
    mutate: update,
    isPending,
    isError,
    error,
  } = useMutation({
    mutationFn: ({
      courseId,
      lessonId,
      isCompleted,
    }: {
      courseId: string;
      lessonId: string;
      isCompleted: boolean;
    }) => updateLessonProgressApi(courseId, lessonId, isCompleted),

    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["progress", "course", variables.courseId],
      });
      queryClient.invalidateQueries({
        queryKey: ["progress", "my-courses"],
      });

      toast.success("Lesson progress updated successfully.");
    },

    onError: (err) => {
      console.error("Failed to update lesson progress.", err);
      toast.error("Failed to update lesson progress. Please try again later.");
    },
  });

  return { update, isPending, isError, error };
}
