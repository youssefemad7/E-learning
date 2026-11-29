import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { findBySlug as findBySlugApi } from "../../services/ApiCategories";
import { toast } from "react-hot-toast";

export function useCategoryBySlug(slug: string) {
  const { refetch, isPending, isError, error, data } = useQuery({
    queryKey: ["categories", "slug", slug],
    queryFn: () => findBySlugApi(slug),
    enabled: Boolean(slug),
  });

  useEffect(() => {
    if (isError) {
      console.log("ERROR", error);
      toast.error("Failed to get category. Please try again later.");
    }
  }, [isError, error]);

  return { refetch, isPending, isError, error, data };
}
