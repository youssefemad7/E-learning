import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  create as createApi,
  type CreateCoursePayload,
} from "../../services/ApiCourses";
import { toast } from "react-hot-toast";

export function useCreateCourse() {
  const queryClient = useQueryClient();

  const {
    mutate: create,
    isPending,
    isError,
    error,
  } = useMutation({
    mutationFn: (payload: CreateCoursePayload) => createApi(payload),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["courses"],
      });
      toast.success("Course created successfully.");
    },

    onError: (err) => {
      console.log("ERROR", err);
      toast.error("Failed to create course. Please try again later.");
    },
  });

  return { create, isPending, isError, error };
}
