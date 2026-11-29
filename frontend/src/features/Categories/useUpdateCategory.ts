import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  update as updateApi,
  type UpdateCategoryPayload,
} from "../../services/ApiCategories";
import { toast } from "react-hot-toast";

export function useUpdateCategory() {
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
      payload: UpdateCategoryPayload;
    }) => updateApi(id, payload),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["categories"],
      });
      toast.success("Category updated successfully.");
    },

    onError: (err) => {
      console.log("ERROR", err);
      toast.error("Failed to update category. Please try again later.");
    },
  });

  return { update, isPending, isError, error };
}
