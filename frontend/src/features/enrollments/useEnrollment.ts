import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { findOne as findOneApi } from "../../services/ApiEnrollments";
import { toast } from "react-hot-toast";

export function useEnrollment(courseId: string) {
  const { refetch, isPending, isError, error, data } = useQuery({
    queryKey: ["enrollments", "detail", courseId],
    queryFn: () => findOneApi(courseId),
    enabled: Boolean(courseId),
  });

  useEffect(() => {
    if (isError) {
      console.error("Failed to get enrollment:", error);
      toast.error("Failed to get enrollment. Please try again later.");
    }
  }, [isError, error]);

  return { refetch, isPending, isError, error, data };
}
