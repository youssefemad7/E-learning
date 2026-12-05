import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createLesson as createLessonApi,
  type CreateLessonPayload,
} from "../../services/ApiLessons";
import { toast } from "react-hot-toast";

export function useCreateLesson() {
  const queryClient = useQueryClient();

  const {
    mutate: create,
    isPending,
    isError,
    error,
  } = useMutation({
    mutationFn: ({
      payload,
      courseId,
    }: {
      payload: CreateLessonPayload;
      courseId: string;
    }) => createLessonApi(payload, courseId),

    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["lessons", "curriculum", variables.courseId],
      });

      // Lesson changes may move a published course back to pending review.
      queryClient.invalidateQueries({ queryKey: ["courses"] });

      toast.success("Lesson created successfully.");
    },

    onError: (err) => {
      console.error("Failed to create lesson:", err);
      toast.error("Failed to create lesson. Please try again later.");
    },
  });

  return { create, isPending, isError, error };
}
