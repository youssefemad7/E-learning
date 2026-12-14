import { apiAuth } from "./ApiAuth";
export const CourseLevel = {
  BEGINNER: "beginner",
  INTERMEDIATE: "intermediate",
  ADVANCED: "advanced",
} as const;
export type CourseLevel = (typeof CourseLevel)[keyof typeof CourseLevel];

export const CourseStatus = {
  DRAFT: "draft",
  PENDING_REVIEW: "pending_review",
  PUBLISHED: "published",
  REJECTED: "rejected",
  UNPUBLISHED: "unpublished",
} as const;
export type CourseStatus = (typeof CourseStatus)[keyof typeof CourseStatus];

// Types

export interface Course {
  _id: string;
  title: string;
  normalizedTitle: string;
  slug: string;
  description: string;
  thumbnail: string;
  price: number;
  category: string;
  instructor: string;
  level: CourseLevel;
  requirements: string[];
  learningOutcomes: string[];
  status: CourseStatus;
  rejectionReason: string | null;
  __v: number;
}

export interface CreateCoursePayload {
  title: string;
  description: string;
  thumbnail: string;
  price: number;
  level: CourseLevel;
  requirements: string[];
  learningOutcomes: string[];
  category: string;
}
export interface GetCoursesParams {
  pageNumber?: number;
  coursePerPage?: number;
  category?: string;
  level?: CourseLevel;
  status?: CourseStatus;
  search?: string;
}
export type UpdateCoursePayload = Partial<CreateCoursePayload>;

// POST /courses
export async function create(payload: CreateCoursePayload): Promise<Course> {
  const response = await apiAuth.post<Course>("/courses", payload);
  return response.data;
}

// GET /courses
export async function findAll(params?: GetCoursesParams): Promise<Course[]> {
  const response = await apiAuth.get<Course[]>("/courses", { params });
  return response.data;
}

// GET /courses/:id
export async function findOne(id: string): Promise<Course> {
  const response = await apiAuth.get<Course>(`/courses/${id}`);
  return response.data;
}

// GET /courses/slug/:slug
export async function findBySlug(slug: string): Promise<Course> {
  const response = await apiAuth.get<Course>(
    `/courses/slug/${encodeURIComponent(slug)}`,
  );
  return response.data;
}

// PATCH /courses/:id
export async function update(
  id: string,
  payload: UpdateCoursePayload,
): Promise<Course> {
  const response = await apiAuth.patch<Course>(`/courses/${id}`, payload);
  return response.data;
}

// DELETE /courses/:id
export async function remove(id: string): Promise<Course> {
  const response = await apiAuth.delete<Course>(`/courses/${id}`);
  return response.data;
}

// PATCH /courses/submit-for-review/:id
export async function submitForReview(id: string): Promise<Course> {
  const response = await apiAuth.patch<Course>(
    `/courses/submit-for-review/${id}`,
  );
  return response.data;
}

// PATCH /courses/approve/:id
export async function approve(id: string): Promise<Course> {
  const response = await apiAuth.patch<Course>(`/courses/approve/${id}`);
  return response.data;
}

// PATCH /courses/reject/:id
export async function reject(id: string, reason: string): Promise<Course> {
  const response = await apiAuth.patch<Course>(`/courses/reject/${id}`, {
    reason,
  });
  return response.data;
}

// PATCH /courses/unpublish/:id
export async function unpublish(id: string): Promise<Course> {
  const response = await apiAuth.patch<Course>(`/courses/unpublish/${id}`);
  return response.data;
}
