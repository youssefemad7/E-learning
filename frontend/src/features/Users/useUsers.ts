import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { findAllUsers, type ManagedUserRole } from "../../services/ApiUsers";

export function useUsers(search?: string, role?: ManagedUserRole) {
  const normalizedSearch = search?.trim() || undefined;

  const query = useQuery({
    queryKey: ["users", normalizedSearch, role],
    queryFn: () => findAllUsers(normalizedSearch, role),
  });

  useEffect(() => {
    if (query.isError) {
      console.error("Failed to load users:", query.error);
      toast.error("Unable to load users. Please try again.");
    }
  }, [query.isError, query.error]);

  return query;
}
