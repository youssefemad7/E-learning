import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  findAll as findAllApi,
  type GetCoursesParams,
} from "../../services/ApiCourses";
import { toast } from "react-hot-toast";

export function useCourses(params?: GetCoursesParams) {
  const { refetch, isPending, isError, error, data } = useQuery({
    queryKey: ["courses", params],
    queryFn: () => findAllApi(params),
  });

  useEffect(() => {
    if (isError) {
      console.log("ERROR", error);
      toast.error("Failed to get courses. Please try again later.");
    }
  }, [isError, error]);

  return { refetch, isPending, isError, error, data };
}
