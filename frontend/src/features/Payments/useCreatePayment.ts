import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createPayment as createPaymentApi,
  type CreatePaymentPayload,
} from "../../services/ApiPayments";
import { toast } from "react-hot-toast";

export function useCreatePayment() {
  const queryClient = useQueryClient();

  const {
    mutate: createPayment,
    isPending,
    isError,
    error,
  } = useMutation({
    mutationFn: ({
      courseId,
      payload,
    }: {
      courseId: string;
      payload: CreatePaymentPayload;
    }) => createPaymentApi(courseId, payload),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["payments", "my-payments"],
      });

      toast.success("Payment created successfully.");
    },

    onError: (err) => {
      console.error("Failed to create payment.", err);
      toast.error("Failed to create payment. Please try again later.");
    },
  });

  return { createPayment, isPending, isError, error };
}
