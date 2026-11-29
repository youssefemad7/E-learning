import { useMutation, useQueryClient } from "@tanstack/react-query";
import { submitForReview as submitForReviewApi } from "../../services/ApiCourses";
import { toast } from "react-hot-toast";

export function useSubmitCourseForReview() {
  const queryClient = useQueryClient();

  const {
    mutate: submitForReview,
    isPending,
    isError,
    error,
  } = useMutation({
    mutationFn: (id: string) => submitForReviewApi(id),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["courses"],
      });
      toast.success("Course submitted for review successfully");
    },

    onError: (err) => {
      console.log("ERROR", err);
      toast.error("Failed to submit course. Please try again later.");
    },
  });

  return { submitForReview, isPending, isError, error };
}
