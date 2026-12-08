import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { getOverview } from "../../services/ApiAdminDashboard";

export function useAdmin() {
  const query = useQuery({
    queryKey: ["admin", "dashboard"],
    queryFn: getOverview,
  });

  useEffect(() => {
    if (query.isError) {
      console.error("Failed to load admin dashboard overview:", query.error);
      toast.error("Unable to load admin dashboard overview. Please try again.");
    }
  }, [query.isError, query.error]);

  return query;
}
