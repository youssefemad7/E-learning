import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  create as createApi,
  type CreateUserDto,
} from "../../services/ApiUsers";

import { toast } from "react-hot-toast";

export function useCreateUser() {
  const queryClient = useQueryClient();

  const {
    mutate: create,
    isPending,
    isError,
    error,
  } = useMutation({
    mutationFn: (createUserDto: CreateUserDto) => createApi(createUserDto),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["users"],
      });
      toast.success("User created successfully.");
    },

    onError: (err) => {
      console.log("ERROR", err);
      toast.error("Failed to create user. Please try again later.");
    },
  });

  return { create, isPending, isError, error };
}
