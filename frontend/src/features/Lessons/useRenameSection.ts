import { useMutation, useQueryClient } from "@tanstack/react-query";
import { renameSection as renameSectionApi } from "../../services/ApiLessons";
import { toast } from "react-hot-toast";

export function useRenameSection() {
  const queryClient = useQueryClient();

  const {
    mutate: rename,
    isPending,
    isError,
    error,
  } = useMutation({
    mutationFn: ({
      courseId,
      oldSectionName,
      newSectionName,
    }: {
      courseId: string;
      oldSectionName: string;
      newSectionName: string;
    }) => renameSectionApi(courseId, oldSectionName, newSectionName),

    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["lessons", "curriculum", variables.courseId],
      });

      // Lesson changes may move a published course back to pending review.
      queryClient.invalidateQueries({ queryKey: ["courses"] });

      toast.success("Section renamed successfully.");
    },

    onError: (err) => {
      console.error("Failed to rename section:", err);
      toast.error("Failed to rename section. Please try again later.");
    },
  });

  return { rename, isPending, isError, error };
}
