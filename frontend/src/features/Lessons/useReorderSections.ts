import { useMutation, useQueryClient } from "@tanstack/react-query";
import { reorderSections as reorderSectionsApi } from "../../services/ApiLessons";
import { toast } from "react-hot-toast";

export function useReorderSections() {
  const queryClient = useQueryClient();

  const {
    mutate: reorder,
    isPending,
    isError,
    error,
  } = useMutation({
    mutationFn: ({
      courseId,
      sectionNames,
    }: {
      courseId: string;
      sectionNames: string[];
    }) => reorderSectionsApi(courseId, sectionNames),

    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["lessons", "curriculum", variables.courseId],
      });

      // Lesson changes may move a published course back to pending review.
      queryClient.invalidateQueries({ queryKey: ["courses"] });

      toast.success("Sections reordered successfully.");
    },

    onError: (err) => {
      console.error("Failed to reorder sections:", err);
      toast.error("Failed to reorder sections. Please try again later.");
    },
  });

  return { reorder, isPending, isError, error };
}
