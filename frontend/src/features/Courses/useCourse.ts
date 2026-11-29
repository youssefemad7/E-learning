import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { findOne as findOneApi } from "../../services/ApiCourses";
import { toast } from "react-hot-toast";

export function useCourse(id: string) {
  const { refetch, isPending, isError, error, data } = useQuery({
    queryKey: ["courses", "detail", id],
    queryFn: () => findOneApi(id),
    enabled: Boolean(id),
  });

  useEffect(() => {
    if (isError) {
      console.log("ERROR", error);
      toast.error("Failed to get course. Please try again later.");
    }
  }, [isError, error]);

  return { refetch, isPending, isError, error, data };
}
