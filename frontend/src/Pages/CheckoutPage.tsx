import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useParams } from "react-router-dom";
import Navbar from "../Component/layout/Navbar";
import Footer from "../Component/layout/Footer";
import { useCourse } from "../features/Courses/useCourse";
import { useCreatePayment } from "../features/Payments/useCreatePayment";

export default function CheckoutPage() {
  const { courseId = "" } = useParams();
  const { data: course, isPending, isError: courseError } = useCourse(courseId);
  const {
    createPayment,
    isPending: creating,
    isError: paymentError,
  } = useCreatePayment();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    createPayment(
      {
        courseId,
        payload: {
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          phoneNumber: phoneNumber.trim(),
        },
      },
      {
        onSuccess: (result) => {
          if (result.checkoutUrl) window.location.assign(result.checkoutUrl);
        },
      },
    );
  };

  if (isPending)
    return (
      <div className="min-h-screen grid place-items-center">
        Preparing checkout...
      </div>
    );
  if (courseError || !course)
    return (
      <div className="grid min-h-screen place-items-center px-4 text-center">
        <div>
          <p className="font-semibold text-red-600">
            Course details could not be loaded.
          </p>
          <Link to="/courses" className="mt-3 inline-block text-[#159b9d]">
            Back to courses
          </Link>
        </div>
      </div>
    );
  if (course.price <= 0)
    return (
      <div className="min-h-screen grid place-items-center">
        <div className="text-center">
          <p>This course is free and does not require payment.</p>
          <Link
            to={`/courses/${course.slug}`}
            className="text-[#159b9d] mt-3 inline-block"
          >
            Return to course
          </Link>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 py-10 lg:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            to={`/courses/${course.slug}`}
            className="text-sm text-[#159b9d]"
          >
            ← Back to course
          </Link>
          <h1 className="text-3xl font-bold text-[#2D3E50] mt-5">
            Secure checkout
          </h1>
          <p className="text-muted-foreground mt-2">
            Your payment will be completed on Paymob's secure hosted checkout
            page.
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8 mt-8 items-start">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-border bg-card p-6 lg:p-8 space-y-5"
            >
              <h2 className="text-xl font-semibold">Billing information</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <label className="text-sm font-medium">
                  First name
                  <input
                    required
                    autoComplete="given-name"
                    value={firstName}
                    onChange={(event) => setFirstName(event.target.value)}
                    className="mt-2 w-full rounded-lg border border-border bg-background px-4 py-3"
                  />
                </label>
                <label className="text-sm font-medium">
                  Last name
                  <input
                    required
                    autoComplete="family-name"
                    value={lastName}
                    onChange={(event) => setLastName(event.target.value)}
                    className="mt-2 w-full rounded-lg border border-border bg-background px-4 py-3"
                  />
                </label>
              </div>
              <label className="text-sm font-medium block">
                Egyptian phone number
                <input
                  required
                  type="tel"
                  autoComplete="tel"
                  placeholder="01xxxxxxxxx"
                  value={phoneNumber}
                  onChange={(event) => setPhoneNumber(event.target.value)}
                  className="mt-2 w-full rounded-lg border border-border bg-background px-4 py-3"
                />
              </label>
              <div className="rounded-xl bg-muted/60 p-4 text-sm text-muted-foreground">
                Card details are entered on Paymob's hosted page. This
                application does not collect or store your card number or CVC.
              </div>
              {paymentError && (
                <p role="alert" className="text-sm text-red-600">
                  We could not create your payment. Please check your details
                  and try again.
                </p>
              )}
              <button
                type="submit"
                disabled={creating}
                className="w-full rounded-xl bg-[#49BBBD] hover:bg-[#3da9ab] text-white font-semibold py-3 disabled:opacity-60"
              >
                {creating ? "Creating payment..." : "Continue to Paymob"}
              </button>
            </form>
            <aside className="rounded-2xl border border-border bg-card p-6">
              <h2 className="text-lg font-bold mb-4">Order summary</h2>
              <div className="aspect-video rounded-xl overflow-hidden bg-muted mb-4">
                {course.thumbnail && (
                  <img
                    src={course.thumbnail}
                    alt={course.title}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
              <h3 className="font-semibold">{course.title}</h3>
              <p className="text-sm text-muted-foreground mt-2 capitalize">
                {course.level} level
              </p>
              <div className="border-t border-border mt-5 pt-5 flex justify-between items-center">
                <span className="text-muted-foreground">Total</span>
                <strong className="text-2xl text-[#2D3E50]">
                  EGP {course.price.toLocaleString("en-EG")}
                </strong>
              </div>
              <p className="text-xs text-muted-foreground mt-4">
                Payment status and course enrollment are confirmed by the
                backend callback after Paymob reports a successful transaction.
              </p>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
