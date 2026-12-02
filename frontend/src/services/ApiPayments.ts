import { apiAuth } from "./ApiAuth";
import type { Course } from "./ApiCourses";

// PaymentStatus

export type PaymentStatus = "pending" | "successful" | "failed" | "expired";
export type PaymentProvider = "paymob";

export interface Payment {
  _id: string;
  amount: number;
  currency: string;
  providerOrderId?: string;
  providerTransactionId?: string;
  intentionId?: string;
  expiresAt: string;
  provider: PaymentProvider;
  status: PaymentStatus;
  course: string;
  student: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface PopulatedPayment extends Omit<Payment, "course"> {
  course: Course;
}
export interface CreatePaymentPayload {
  firstName: string;
  lastName: string;
  phoneNumber: string;
}
export interface CreatePaymentResponse {
  paymentId: string;
  status: PaymentStatus;
  expiresAt: string;
  checkoutUrl: string;
}

// POST /payments/:courseId
export async function createPayment(
  courseId: string,
  payload: CreatePaymentPayload,
): Promise<CreatePaymentResponse> {
  const response = await apiAuth.post<CreatePaymentResponse>(
    `/payments/${courseId}`,
    payload,
  );
  return response.data;
}

// GET /payments/my-payments
export async function findMyPayments(): Promise<PopulatedPayment[]> {
  const response = await apiAuth.get<PopulatedPayment[]>(
    `/payments/my-payments`,
  );
  return response.data;
}
// GET /payments/:paymentId
export async function findOne(paymentId: string): Promise<PopulatedPayment> {
  const response = await apiAuth.get<PopulatedPayment>(
    `/payments/${paymentId}`,
  );
  return response.data;
}
