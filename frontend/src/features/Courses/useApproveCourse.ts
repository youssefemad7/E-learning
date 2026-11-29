import { useMutation, useQueryClient } from "@tanstack/react-query";
import { approve as approveApi } from "../../services/ApiCourses";
import { toast } from "react-hot-toast";

export function useApproveCourse() {
  const queryClient = useQueryClient();

  const {
    mutate: approve,
    isPending,
    isError,
    error,
  } = useMutation({
    mutationFn: (id: string) => approveApi(id),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["courses"],
      });
      toast.success("Course Approved successfully");
    },

    onError: (err) => {
      console.log("ERROR", err);
      toast.error("Failed to approve course. Please try again later.");
    },
  });

  return { approve, isPending, isError, error };
}
