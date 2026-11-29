import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  create as createApi,
  type CreateCategoryPayload,
} from "../../services/ApiCategories";
import { toast } from "react-hot-toast";

export function useCreateCategory() {
  const queryClient = useQueryClient();

  const {
    mutate: create,
    isPending,
    isError,
    error,
  } = useMutation({
    mutationFn: (payload: CreateCategoryPayload) => createApi(payload),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["categories"],
      });
      toast.success("Category created successfully.");
    },

    onError: (err) => {
      console.log("ERROR", err);
      toast.error("Failed to create category. Please try again later.");
    },
  });

  return { create, isPending, isError, error };
}
