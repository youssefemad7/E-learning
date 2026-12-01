import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { findMyCourses as findMyCoursesApi } from "../../services/ApiEnrollments";
import { toast } from "react-hot-toast";

export function useMyCourses() {
  const { refetch, isPending, isError, error, data } = useQuery({
    queryKey: ["enrollments", "my-courses"],
    queryFn: () => findMyCoursesApi(),
  });

  useEffect(() => {
    if (isError) {
      console.error("Failed to get enrollments:", error);
      toast.error("Failed to get enrollments. Please try again later.");
    }
  }, [isError, error]);

  return { refetch, isPending, isError, error, data };
}
