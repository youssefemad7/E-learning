import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { getMyCoursesProgress as getMyCoursesProgressApi } from "../../services/ApiProgress";
import { toast } from "react-hot-toast";

export function useMyCoursesProgress() {
  const { refetch, isPending, isError, error, data } = useQuery({
    queryKey: ["progress", "my-courses"],
    queryFn: () => getMyCoursesProgressApi(),
  });

  useEffect(() => {
    if (isError) {
      console.error("Failed to get my courses progress:", error);
      toast.error("Failed to get my courses progress. Please try again later.");
    }
  }, [isError, error]);

  return { refetch, isPending, isError, error, data };
}
