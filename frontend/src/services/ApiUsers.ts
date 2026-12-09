import { apiAuth } from "./ApiAuth";

export type UserRole = "student" | "instructor" | "admin";

export type ManagedUserRole = "student" | "instructor";

export interface AdminUser {
  _id: string;
  name: string;
  email: string;
  role: UserRole;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateUserDto {
  name: string;
  email: string;
  password: string;
  role: ManagedUserRole;
}

export interface UpdateUserDto {
  name?: string;
  email?: string;
  role?: ManagedUserRole;
  isActive?: boolean;
}

// POST /user — Create a student or instructor.
export async function create(createUserDto: CreateUserDto): Promise<AdminUser> {
  const response = await apiAuth.post<AdminUser>("/user", createUserDto);
  return response.data;
}

// GET /user — Get all users with optional search and role filters.
export async function findAllUsers(
  search?: string,
  role?: ManagedUserRole,
): Promise<AdminUser[]> {
  const response = await apiAuth.get<AdminUser[]>("/user", {
    params: { search, role },
  });

  return response.data;
}

// PATCH /user/:userId — Update user information or account status.
export async function update(
  userId: string,
  updateUserDto: UpdateUserDto,
): Promise<AdminUser> {
  const response = await apiAuth.patch<AdminUser>(
    `/user/${userId}`,
    updateUserDto,
  );

  return response.data;
}
