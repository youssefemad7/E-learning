import { apiAuth } from "./ApiAuth";

export interface AdminDashboardOverview {
  users: {
    total: number;
    byRole: {
      student: number;
      instructor: number;
      admin: number;
    };
  };
  courses: {
    total: number;
    byStatus: {
      draft: number;
      pending_review: number;
      published: number;
      rejected: number;
      unpublished: number;
    };
  };
  categories: {
    total: number;
  };
  enrollments: {
    active: number;
  };
  payments: {
    successfulCount: number;
    successfulTotal: number;
    currency: string;
  };
}

// GET /admin-dashboard — protected by the backend Admin role guard.
export async function getOverview(): Promise<AdminDashboardOverview> {
  const response = await apiAuth.get<AdminDashboardOverview>(
    "/admin-dashboard/overview",
  );
  return response.data;
}
