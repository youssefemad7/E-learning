import { useMutation, useQueryClient } from "@tanstack/react-query";
import { unpublish as unpublishApi } from "../../services/ApiCourses";
import { toast } from "react-hot-toast";

export function useUnpublishCourse() {
  const queryClient = useQueryClient();

  const {
    mutate: unpublish,
    isPending,
    isError,
    error,
  } = useMutation({
    mutationFn: (id: string) => unpublishApi(id),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["courses"],
      });
      toast.success("Course Unpublished successfully");
    },

    onError: (err) => {
      console.log("ERROR", err);
      toast.error("Failed to unpublish course. Please try again later.");
    },
  });

  return { unpublish, isPending, isError, error };
}
