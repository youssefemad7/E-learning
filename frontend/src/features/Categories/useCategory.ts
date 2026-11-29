import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { findOne as findOneApi } from "../../services/ApiCategories";
import { toast } from "react-hot-toast";

export function useCategory(id: string) {
  const { refetch, isPending, isError, error, data } = useQuery({
    queryKey: ["categories", "detail", id],
    queryFn: () => findOneApi(id),
    enabled: Boolean(id),
  });

  useEffect(() => {
    if (isError) {
      console.log("ERROR", error);
      toast.error("Failed to get category. Please try again later.");
    }
  }, [isError, error]);

  return { refetch, isPending, isError, error, data };
}
