import { useMutation, useQueryClient } from "@tanstack/react-query";
import { cancel as cancelApi } from "../../services/ApiEnrollments";
import { toast } from "react-hot-toast";

export function useCancelEnrollment() {
  const queryClient = useQueryClient();

  const {
    mutate: cancel,
    isPending,
    isError,
    error,
  } = useMutation({
    mutationFn: (courseId: string) => cancelApi(courseId),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["enrollments"],
      });

      toast.success("Enrollment canceled successfully.");
    },

    onError: (err) => {
      console.error("Failed to cancel enrollment:", err);
      toast.error("Failed to cancel enrollment. Please try again later.");
    },
  });

  return { cancel, isPending, isError, error };
}
