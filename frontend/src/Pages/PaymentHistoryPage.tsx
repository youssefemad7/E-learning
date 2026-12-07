import { Link } from "react-router-dom";
import Navbar from "../Component/layout/Navbar";
import Footer from "../Component/layout/Footer";
import { useMyPayments } from "../features/Payments/useMyPayments";
import type { PaymentStatus } from "../services/ApiPayments";

const statusStyles: Record<PaymentStatus, string> = {
  pending: "bg-amber-100 text-amber-700",
  successful: "bg-green-100 text-green-700",
  failed: "bg-red-100 text-red-700",
  expired: "bg-slate-100 text-slate-600",
};

function formatDate(date: string) {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Date unavailable";
  }

  return parsedDate.toLocaleString("en-EG", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatAmount(amount: number, currency: string) {
  return new Intl.NumberFormat("en-EG", {
    style: "currency",
    currency: currency || "EGP",
  }).format(amount);
}

export default function PaymentHistoryPage() {
  const { data: payments = [], isPending, isError, refetch } = useMyPayments();

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />

      <main className="flex-1">
        <section className="bg-[#2D3E50] px-4 py-12 text-white sm:px-6 lg:px-8 lg:py-16">
          <div className="mx-auto max-w-7xl">
            <p className="text-sm font-semibold text-[#49BBBD]">YOUR ACCOUNT</p>

            <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
              Payment History
            </h1>

            <p className="mt-3 max-w-2xl text-sm text-white/75 sm:text-base">
              View your previous payments and check the status of each
              transaction.
            </p>
          </div>
        </section>

        <section className="px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <div className="mx-auto max-w-7xl">
            <div className="mb-7">
              <h2 className="text-2xl font-bold text-[#2D3E50]">
                Your transactions
              </h2>

              {!isPending && !isError && (
                <p className="mt-1 text-sm text-muted-foreground">
                  {payments.length}{" "}
                  {payments.length === 1 ? "payment" : "payments"} found
                </p>
              )}
            </div>

            {isPending && (
              <div
                role="status"
                className="rounded-2xl border border-border bg-card px-6 py-16 text-center text-muted-foreground"
              >
                Loading your payment history...
              </div>
            )}

            {isError && (
              <div
                role="alert"
                className="rounded-2xl border border-red-200 bg-red-50 px-6 py-12 text-center"
              >
                <h3 className="font-semibold text-red-700">
                  We couldn't load your payment history.
                </h3>

                <p className="mt-2 text-sm text-red-600">
                  Please check your connection and try again.
                </p>

                <button
                  type="button"
                  onClick={() => void refetch()}
                  className="mt-5 rounded-lg bg-[#2D3E50] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1f2d3b]"
                >
                  Try again
                </button>
              </div>
            )}

            {!isPending && !isError && payments.length === 0 && (
              <div className="rounded-2xl border border-dashed border-border px-6 py-16 text-center">
                <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#49BBBD]/10 text-2xl text-[#159b9d]">
                  <span aria-hidden="true">$</span>
                </div>

                <h3 className="mt-4 text-xl font-bold text-[#2D3E50]">
                  No payments yet
                </h3>

                <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
                  Your payment transactions will appear here when you purchase a
                  course.
                </p>

                <Link
                  to="/courses"
                  className="mt-6 inline-flex rounded-lg bg-[#49BBBD] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#3da9ab]"
                >
                  Explore courses
                </Link>
              </div>
            )}

            {!isPending && !isError && payments.length > 0 && (
              <div className="space-y-5">
                {payments.map((payment) => (
                  <article
                    key={payment._id}
                    className="flex flex-col gap-5 rounded-2xl border border-border bg-card p-5 shadow-sm sm:flex-row sm:items-center sm:p-6"
                  >
                    <div className="h-36 w-full shrink-0 overflow-hidden rounded-xl bg-muted sm:h-28 sm:w-44">
                      {payment.course?.thumbnail ? (
                        <img
                          src={payment.course.thumbnail}
                          alt={payment.course.title}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="grid h-full place-items-center text-sm text-muted-foreground">
                          Course image
                        </div>
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="text-lg font-bold text-[#2D3E50]">
                          {payment.course?.title ?? "Course unavailable"}
                        </h3>

                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                            statusStyles[payment.status]
                          }`}
                        >
                          {payment.status}
                        </span>
                      </div>

                      <p className="mt-2 text-sm text-muted-foreground">
                        Payment date: {formatDate(payment.createdAt)}
                      </p>

                      <p className="mt-1 text-sm text-muted-foreground">
                        Payment ID: {payment._id}
                      </p>
                    </div>

                    <div className="flex shrink-0 flex-col items-start gap-3 border-t border-border pt-4 sm:items-end sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
                      <p className="text-xl font-bold text-[#2D3E50]">
                        {formatAmount(payment.amount, payment.currency)}
                      </p>

                      <Link
                        to={`/payment-history/${payment._id}`}
                        className="text-sm font-semibold text-[#159b9d] transition hover:text-[#117f81]"
                      >
                        View payment details →
                      </Link>

                      {payment.course?.slug && (
                        <Link
                          to={`/courses/${payment.course.slug}`}
                          className="text-sm font-medium text-muted-foreground transition hover:text-[#159b9d]"
                        >
                          View course
                        </Link>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
