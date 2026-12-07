import { Link, useParams } from "react-router-dom";
import Navbar from "../Component/layout/Navbar";
import Footer from "../Component/layout/Footer";
import { usePayment } from "../features/Payments/usePayment";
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

export default function PaymentDetailsPage() {
  const { paymentId = "" } = useParams();
  const {
    data: payment,
    isPending,
    isError,
    refetch,
  } = usePayment(paymentId);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />

      <main className="flex-1">
        <section className="bg-[#2D3E50] px-4 py-12 text-white sm:px-6 lg:px-8 lg:py-16">
          <div className="mx-auto max-w-4xl">
            <Link
              to="/payment-history"
              className="text-sm text-white/75 transition hover:text-white"
            >
              ← Back to payment history
            </Link>
            <p className="mt-7 text-sm font-semibold text-[#49BBBD]">
              YOUR ACCOUNT
            </p>
            <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
              Payment details
            </h1>
            <p className="mt-3 text-sm text-white/75 sm:text-base">
              Review the information and current status of this transaction.
            </p>
          </div>
        </section>

        <section className="px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <div className="mx-auto max-w-4xl">
            {isPending && (
              <div
                role="status"
                className="rounded-2xl border border-border bg-card px-6 py-16 text-center text-muted-foreground"
              >
                Loading payment details...
              </div>
            )}

            {isError && (
              <div
                role="alert"
                className="rounded-2xl border border-red-200 bg-red-50 px-6 py-12 text-center"
              >
                <h2 className="font-semibold text-red-700">
                  We couldn't load this payment.
                </h2>
                <p className="mt-2 text-sm text-red-600">
                  The payment may not exist, or you may not have access to it.
                  Please try again.
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => void refetch()}
                    className="rounded-lg bg-[#2D3E50] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1f2d3b]"
                  >
                    Try again
                  </button>
                  <Link
                    to="/payment-history"
                    className="rounded-lg border border-border px-5 py-2.5 text-sm font-semibold text-[#2D3E50]"
                  >
                    Payment history
                  </Link>
                </div>
              </div>
            )}

            {!isPending && !isError && payment && (
              <div className="space-y-6">
                <article className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="text-xl font-bold text-[#2D3E50]">
                      Transaction status
                    </h2>
                    <span
                      className={`rounded-full px-4 py-1.5 text-sm font-semibold capitalize ${statusStyles[payment.status]}`}
                    >
                      {payment.status}
                    </span>
                  </div>

                  {payment.status === "pending" && (
                    <p className="mt-4 rounded-xl bg-amber-50 p-4 text-sm leading-6 text-amber-800">
                      We're waiting for payment confirmation. This page checks
                      for updates automatically every few seconds while the
                      payment is pending.
                    </p>
                  )}

                  {payment.status === "successful" && (
                    <div className="mt-4 rounded-xl bg-green-50 p-4 text-sm leading-6 text-green-800">
                      Your payment was successful. You can now access your
                      course.
                    </div>
                  )}

                  {payment.status === "failed" && (
                    <p className="mt-4 rounded-xl bg-red-50 p-4 text-sm leading-6 text-red-800">
                      This payment failed. You can return to the course page
                      and try purchasing it again.
                    </p>
                  )}

                  {payment.status === "expired" && (
                    <p className="mt-4 rounded-xl bg-slate-100 p-4 text-sm leading-6 text-slate-700">
                      This payment session has expired. Return to the course
                      page to start a new checkout.
                    </p>
                  )}
                </article>

                <article className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-8">
                  <h2 className="text-xl font-bold text-[#2D3E50]">
                    Payment summary
                  </h2>

                  <div className="mt-6 flex flex-col gap-5 sm:flex-row">
                    <div className="h-40 w-full shrink-0 overflow-hidden rounded-xl bg-muted sm:h-28 sm:w-44">
                      {payment.course?.thumbnail ? (
                        <img
                          src={payment.course.thumbnail}
                          alt={payment.course.title}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="grid h-full place-items-center text-sm text-muted-foreground">
                          Course image
                        </div>
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="text-lg font-bold text-[#2D3E50]">
                        {payment.course?.title ?? "Course unavailable"}
                      </h3>
                      {payment.course?.slug && (
                        <Link
                          to={`/courses/${payment.course.slug}`}
                          className="mt-2 inline-block text-sm font-semibold text-[#159b9d] hover:text-[#117f81]"
                        >
                          View course →
                        </Link>
                      )}
                      <p className="mt-4 text-2xl font-bold text-[#2D3E50]">
                        {formatAmount(payment.amount, payment.currency)}
                      </p>
                    </div>
                  </div>

                  <dl className="mt-7 grid gap-4 border-t border-border pt-6 sm:grid-cols-2">
                    <div>
                      <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                        Payment ID
                      </dt>
                      <dd className="mt-1 break-all text-sm font-medium text-[#2D3E50]">
                        {payment._id}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                        Provider
                      </dt>
                      <dd className="mt-1 text-sm font-medium capitalize text-[#2D3E50]">
                        {payment.provider}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                        Created at
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-[#2D3E50]">
                        {formatDate(payment.createdAt)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                        Expires at
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-[#2D3E50]">
                        {formatDate(payment.expiresAt)}
                      </dd>
                    </div>
                  </dl>
                </article>

                <div className="flex flex-wrap gap-3">
                  {payment.status === "successful" && payment.course?._id && (
                    <Link
                      to={`/learn/${payment.course._id}`}
                      className="rounded-lg bg-[#49BBBD] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#3da9ab]"
                    >
                      Start learning
                    </Link>
                  )}

                  {(payment.status === "failed" ||
                    payment.status === "expired") &&
                    payment.course?.slug && (
                      <Link
                        to={`/courses/${payment.course.slug}`}
                        className="rounded-lg bg-[#49BBBD] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#3da9ab]"
                      >
                        Return to course
                      </Link>
                    )}

                  <Link
                    to="/payment-history"
                    className="rounded-lg border border-border px-6 py-3 text-sm font-semibold text-[#2D3E50] transition hover:bg-muted"
                  >
                    Back to payment history
                  </Link>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
