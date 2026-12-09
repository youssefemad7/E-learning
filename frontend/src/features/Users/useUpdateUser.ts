import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  update as updateApi,
  type UpdateUserDto,
} from "../../services/ApiUsers";

import { toast } from "react-hot-toast";

export function useUpdateUser() {
  const queryClient = useQueryClient();

  const {
    mutate: update,
    isPending,
    isError,
    error,
  } = useMutation({
    mutationFn: ({
      userId,
      updateUserDto,
    }: {
      userId: string;
      updateUserDto: UpdateUserDto;
    }) => updateApi(userId, updateUserDto),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["users"],
      });
      toast.success("User updated successfully.");
    },

    onError: (err) => {
      console.log("ERROR", err);
      toast.error("Failed to update user. Please try again later.");
    },
  });

  return { update, isPending, isError, error };
}
