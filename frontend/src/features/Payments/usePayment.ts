import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { findOne as findOneApi } from "../../services/ApiPayments";
import { toast } from "react-hot-toast";

export function usePayment(paymentId?: string) {
  const { refetch, isPending, isError, error, data } = useQuery({
    queryKey: ["payments", "detail", paymentId],
    queryFn: () => findOneApi(paymentId!),
    enabled: Boolean(paymentId),
    refetchInterval: (query) =>
      query.state.data?.status === "pending" ? 5000 : false,
  });

  useEffect(() => {
    if (isError) {
      console.error("Failed to get payment:", error);
      toast.error("Failed to get payment. Please try again later.");
    }
  }, [isError, error]);

  return { refetch, isPending, isError, error, data };
}
