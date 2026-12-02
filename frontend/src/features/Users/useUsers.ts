import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { findAllUsers } from "../../services/ApiUsers";

export function useUsers() {
  const query = useQuery({
    queryKey: ["users"],
    queryFn: findAllUsers,
  });

  useEffect(() => {
    if (query.isError) {
      console.error("Failed to load users:", query.error);
      toast.error("Unable to load users. Please try again.");
    }
  }, [query.isError, query.error]);

  return query;
}
