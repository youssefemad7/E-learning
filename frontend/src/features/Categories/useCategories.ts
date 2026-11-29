import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { findAll as findAllApi } from "../../services/ApiCategories";
import { toast } from "react-hot-toast";

export function useCategories() {
  const { refetch, isPending, isError, error, data } = useQuery({
    queryKey: ["categories"],
    queryFn: findAllApi,
  });

  useEffect(() => {
    if (isError) {
      console.log("ERROR", error);
      toast.error("Failed to get categories. Please try again later.");
    }
  }, [isError, error]);

  return { refetch, isPending, isError, error, data };
}
