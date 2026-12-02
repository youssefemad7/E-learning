import { apiAuth } from "./ApiAuth";
import type { Course } from "./ApiCourses";

// Types

// Response from PATCH updateLessonProgress
export interface LessonProgress {
  _id: string;
  student: string;
  course: string;
  lesson: string;
  isCompleted: boolean;
  completedAt: string | null;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

// A lesson with its progress information
export interface ProgressLesson {
  _id: string;
  title: string;
  section: string;
  sectionOrder: number;
  lessonOrder: number;
  isCompleted: boolean;
  completedAt: string | null;
}

// Response from GET /progress/courses/:courseId
export interface CourseProgress {
  course: Course;
  totalLessons: number;
  completedLessons: number;
  progressPercentage: number;
  lessons: ProgressLesson[];
  lastActivity: string | null;
}

// Response from GET /progress/my-courses
export type MyCoursesProgress = CourseProgress[];

// PATCH /progress/courses/:courseId/lessons/:lessonId
export async function updateLessonProgress(
  courseId: string,
  lessonId: string,
  isCompleted: boolean,
): Promise<LessonProgress> {
  const response = await apiAuth.patch<LessonProgress>(
    `/progress/courses/${courseId}/lessons/${lessonId}`,
    { isCompleted },
  );
  return response.data;
}

// GET /progress/courses/:courseId
export async function getCourseProgress(
  courseId: string,
): Promise<CourseProgress> {
  const response = await apiAuth.get<CourseProgress>(
    `/progress/courses/${courseId}`,
  );
  return response.data;
}

// GET /progress/my-courses
export async function getMyCoursesProgress(): Promise<MyCoursesProgress> {
  const response = await apiAuth.get<MyCoursesProgress>("/progress/my-courses");
  return response.data;
}
