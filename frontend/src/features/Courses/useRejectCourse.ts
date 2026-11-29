import { useMutation, useQueryClient } from "@tanstack/react-query";
import { reject as rejectApi } from "../../services/ApiCourses";
import { toast } from "react-hot-toast";

export function useRejectCourse() {
  const queryClient = useQueryClient();

  const {
    mutate: reject,
    isPending,
    isError,
    error,
  } = useMutation({
    mutationFn: ({ id, reason }: { id: string; reason: string }) =>
      rejectApi(id, reason),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["courses"],
      });
      toast.success("Course Rejected successfully");
    },

    onError: (err) => {
      console.log("ERROR", err);
      toast.error("Failed to reject course. Please try again later.");
    },
  });

  return { reject, isPending, isError, error };
}
