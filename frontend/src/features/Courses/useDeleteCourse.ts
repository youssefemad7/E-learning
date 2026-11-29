import { useMutation, useQueryClient } from "@tanstack/react-query";
import { remove as removeApi } from "../../services/ApiCourses";
import { toast } from "react-hot-toast";

export function useDeleteCourse() {
  const queryClient = useQueryClient();

  const {
    mutate: remove,
    isPending,
    isError,
    error,
  } = useMutation({
    mutationFn: (id: string) => removeApi(id),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["courses"],
      });
      toast.success("Course deleted successfully.");
    },

    onError: (err) => {
      console.log("ERROR", err);
      toast.error("Failed to delete course. Please try again later.");
    },
  });

  return { remove, isPending, isError, error };
}
