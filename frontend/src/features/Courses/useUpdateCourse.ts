import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  update as updateApi,
  type UpdateCoursePayload,
} from "../../services/ApiCourses";
import { toast } from "react-hot-toast";

export function useUpdateCourse() {
  const queryClient = useQueryClient();

  const {
    mutate: update,
    isPending,
    isError,
    error,
  } = useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: UpdateCoursePayload;
    }) => updateApi(id, payload),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["courses"],
      });
      toast.success("Course updated successfully.");
    },

    onError: (err) => {
      console.log("ERROR", err);
      toast.error("Failed to update course. Please try again later.");
    },
  });

  return { update, isPending, isError, error };
}
