import { useMutation, useQueryClient } from "@tanstack/react-query";
import { enroll as enrollApi } from "../../services/ApiEnrollments";
import { toast } from "react-hot-toast";

export function useEnroll() {
  const queryClient = useQueryClient();

  const {
    mutate: enroll,
    isPending,
    isError,
    error,
  } = useMutation({
    mutationFn: (courseId: string) => enrollApi(courseId),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["enrollments"],
      });

      toast.success("Enrollment created successfully.");
    },

    onError: (err) => {
      console.error("Failed to create enrollment:", err);
      toast.error("Failed to create enrollment. Please try again later.");
    },
  });

  return { enroll, isPending, isError, error };
}
