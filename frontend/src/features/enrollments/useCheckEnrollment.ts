import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { checkEnrollment as checkEnrollmentApi } from "../../services/ApiEnrollments";
import { toast } from "react-hot-toast";

export function useCheckEnrollment(courseId: string) {
  const { refetch, isPending, isError, error, data } = useQuery({
    queryKey: ["enrollments", "check", courseId],
    queryFn: () => checkEnrollmentApi(courseId),
    enabled: Boolean(courseId),
  });

  useEffect(() => {
    if (isError) {
      console.error("Failed to check enrollment:", error);
      toast.error("Failed to check enrollment. Please try again later.");
    }
  }, [isError, error]);

  return { refetch, isPending, isError, error, data };
}
