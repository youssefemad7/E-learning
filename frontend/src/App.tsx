import {
  BrowserRouter,
  Navigate,
  Outlet,
  Route,
  Routes,
} from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { useRestoreSession } from "./features/Auth/useRestoreSession";
import ProtectedRoute from "./Component/auth/ProtectedRoute";

import Home from "./Pages/Home";
import Courses from "./Pages/Courses";
import MyLearning from "./Pages/MyLearning";
import Blog from "./Pages/Blog";
import BlogDetail from "./Pages/BlogDetail";
import CheckoutPage from "./Pages/CheckoutPage";
import CourseDetailPage from "./Pages/CourseDetailPage";
import CourseViewPage from "./Pages/CourseViewPage";
import InstructorDashboardPage from "./Pages/InstructorDashboardPage";
import AdminReviewPage from "./Pages/AdminReviewPage";
import AdminUsersPage from "./Pages/AdminUsersPage";
import AdminCategoriesPage from "./Pages/AdminCategoriesPage";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import PaymentHistoryPage from "./Pages/PaymentHistoryPage";
import PaymentDetailsPage from "./Pages/PaymentDetailsPage";
import AdminDashboardPage from "./Pages/AdminDashboardPage";

type Role = "student" | "instructor" | "admin";

function RoleRoute({
  user,
  allowedRoles,
}: {
  user: { role: Role } | null;
  allowedRoles: Role[];
}) {
  if (!user || !allowedRoles.includes(user.role)) {
    return <Navigate to="/home" replace />;
  }

  return <Outlet />;
}

const App = () => {
  const { isRestoring, user } = useRestoreSession();

  if (isRestoring) {
    return (
      <div className="grid min-h-screen place-items-center">
        Checking session...
      </div>
    );
  }

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={user ? <Navigate to="/home" replace /> : <Login />}
          />
          <Route
            path="/register"
            element={user ? <Navigate to="/home" replace /> : <Register />}
          />

          <Route element={<ProtectedRoute user={user} />}>
            <Route path="/home" element={<Home />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blogdetail" element={<BlogDetail />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/courses/:slug" element={<CourseDetailPage />} />

            <Route
              element={<RoleRoute user={user} allowedRoles={["student"]} />}
            >
              <Route path="/my-learning" element={<MyLearning />} />
              <Route path="/learn/:courseId" element={<CourseViewPage />} />
              <Route path="/checkout/:courseId" element={<CheckoutPage />} />
              <Route path="/payment-history" element={<PaymentHistoryPage />} />
              <Route
                path="/payment-history/:paymentId"
                element={<PaymentDetailsPage />}
              />
            </Route>

            <Route
              element={<RoleRoute user={user} allowedRoles={["instructor"]} />}
            >
              <Route path="/instructor" element={<InstructorDashboardPage />} />
            </Route>

            <Route element={<RoleRoute user={user} allowedRoles={["admin"]} />}>
              <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
              <Route path="/admin/users" element={<AdminUsersPage />} />
              <Route
                path="/admin/categories"
                element={<AdminCategoriesPage />}
              />
              <Route path="/admin/reviews" element={<AdminReviewPage />} />
            </Route>
          </Route>

          {/* Legacy prototype URLs redirect to the active course catalog. */}
          <Route
            path="/membership"
            element={<Navigate to="/courses" replace />}
          />
          <Route path="/search" element={<Navigate to="/courses" replace />} />
          <Route
            path="/coursespage"
            element={<Navigate to="/courses" replace />}
          />
          <Route
            path="/coursecalendar1"
            element={<Navigate to="/courses" replace />}
          />
          <Route
            path="/coursecalendar2"
            element={<Navigate to="/courses" replace />}
          />
          <Route
            path="/coursecalendarpage"
            element={<Navigate to="/courses" replace />}
          />
          <Route
            path="/meetingpage"
            element={<Navigate to="/courses" replace />}
          />
          <Route path="*" element={<Navigate to="/courses" replace />} />
        </Routes>
      </BrowserRouter>

      <Toaster
        position="top-center"
        gutter={12}
        containerStyle={{ margin: "8px" }}
        toastOptions={{
          success: { duration: 3000 },
          error: { duration: 5000 },
          style: {
            fontSize: "16px",
            maxWidth: "500px",
            padding: "16px 24px",
            backgroundColor: "var(--color-grey-0)",
            color: "var(--color-grey-700)",
          },
        }}
      />
    </>
  );
};

export default App;
