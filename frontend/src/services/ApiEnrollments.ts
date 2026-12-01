import { apiAuth } from "./ApiAuth";
import type { CourseLevel, CourseStatus } from "./ApiCourses";
// Types

export type EnrollmentStatus = "active" | "cancelled";

export interface Enrollment {
  _id: string;
  course: string;
  student: string;
  status: EnrollmentStatus;
  enrolledAt: string;
  cancelledAt: string | null;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface EnrolledCourse {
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
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface MyEnrollment extends Omit<Enrollment, "course"> {
  course: EnrolledCourse;
}

// POST /enrollments/:courseId
export async function enroll(courseId: string): Promise<Enrollment> {
  const response = await apiAuth.post<Enrollment>(`/enrollments/${courseId}`);
  return response.data;
}

// GET /enrollments
export async function findMyCourses(): Promise<MyEnrollment[]> {
  const response = await apiAuth.get<MyEnrollment[]>(`/enrollments`);
  return response.data;
}

// GET /enrollments/check/:courseId
export async function checkEnrollment(courseId: string): Promise<boolean> {
  const response = await apiAuth.get<boolean>(`/enrollments/check/${courseId}`);
  return response.data;
}

// GET /enrollments/:courseId
export async function findOne(courseId: string): Promise<Enrollment> {
  const response = await apiAuth.get<Enrollment>(`/enrollments/${courseId}`);
  return response.data;
}

// PATCH /enrollments/cancel/:courseId
export async function cancel(courseId: string): Promise<Enrollment> {
  const response = await apiAuth.patch<Enrollment>(
    `/enrollments/cancel/${courseId}`,
  );
  return response.data;
}
