import { useMutation, useQueryClient } from "@tanstack/react-query";
import { remove as removeApi } from "../../services/ApiCategories";
import { toast } from "react-hot-toast";

export function useDeleteCategory() {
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
        queryKey: ["categories"],
      });
      toast.success("Category deleted successfully.");
    },

    onError: (err) => {
      console.log("ERROR", err);
      toast.error("Failed to delete category. Please try again later.");
    },
  });

  return { remove, isPending, isError, error };
}
