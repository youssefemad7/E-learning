import { apiAuth } from "./ApiAuth";

export type UserRole = "student" | "instructor" | "admin";

export interface AdminUser {
  _id: string;
  name: string;
  email: string;
  role: UserRole;
  createdAt?: string;
  updatedAt?: string;
}

// GET /user — protected by the backend Admin role guard.
export async function findAllUsers(): Promise<AdminUser[]> {
  const response = await apiAuth.get<AdminUser[]>("/user");
  return response.data;
}
