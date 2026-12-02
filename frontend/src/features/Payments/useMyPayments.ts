import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { findMyPayments as findMyPaymentsApi } from "../../services/ApiPayments";
import { toast } from "react-hot-toast";

export function useMyPayments() {
  const { refetch, isPending, isError, error, data } = useQuery({
    queryKey: ["payments", "my-payments"],
    queryFn: () => findMyPaymentsApi(),
  });

  useEffect(() => {
    if (isError) {
      console.error("Failed to get payments:", error);
      toast.error("Failed to get payments. Please try again later.");
    }
  }, [isError, error]);

  return { refetch, isPending, isError, error, data };
}
