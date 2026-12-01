import { apiAuth } from "./ApiAuth";
// Types

export interface Lesson {
  _id: string;
  title: string;
  description: string;
  videoUrl: string;
  duration: number;
  isPreview: boolean;
  section: string;
  sectionOrder: number;
  lessonOrder: number;
  course: string;
  __v: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateLessonPayload {
  title: string;
  description: string;
  videoUrl: string;
  duration: number;
  isPreview?: boolean;
  section: string;
}
export interface CourseCurriculum {
  courseId: string;
  sections: {
    name: string;
    sectionOrder: number;
    lessons: {
      id: string;
      title: string;
      lessonOrder: number;
      duration: number;
      isPreview: boolean;
    }[];
  }[];
}

export interface SectionOperationResult {
  message: string;
  modifiedCount: number;
}

export type UpdateLessonPayload = Partial<CreateLessonPayload>;

// POST /lessons/:courseId
export async function createLesson(
  payload: CreateLessonPayload,
  courseId: string,
): Promise<Lesson> {
  const response = await apiAuth.post<Lesson>(`/lessons/${courseId}`, payload);
  return response.data;
}

// GET /lessons/:courseId
export async function findAllLessons(
  courseId: string,
): Promise<CourseCurriculum> {
  const response = await apiAuth.get<CourseCurriculum>(`/lessons/${courseId}`);
  return response.data;
}

// GET /lessons/single/:lessonId
export async function findOneLesson(lessonId: string): Promise<Lesson> {
  const response = await apiAuth.get<Lesson>(`/lessons/single/${lessonId}`);
  return response.data;
}

// PATCH /lessons/:courseId/:lessonId
export async function updateLesson(
  courseId: string,
  lessonId: string,
  payload: UpdateLessonPayload,
): Promise<Lesson> {
  const response = await apiAuth.patch<Lesson>(
    `/lessons/${courseId}/${lessonId}`,
    payload,
  );
  return response.data;
}

// DELETE /lessons/:courseId/:lessonId
export async function deleteLesson(
  courseId: string,
  lessonId: string,
): Promise<Lesson> {
  const response = await apiAuth.delete<Lesson>(
    `/lessons/${courseId}/${lessonId}`,
  );
  return response.data;
}

// PATCH /lessons/:courseId/sections/rename
export async function renameSection(
  courseId: string,
  oldSectionName: string,
  newSectionName: string,
): Promise<SectionOperationResult> {
  const response = await apiAuth.patch<SectionOperationResult>(
    `/lessons/${courseId}/sections/rename`,
    {
      oldSectionName,
      newSectionName,
    },
  );
  return response.data;
}

// PATCH /lessons/:courseId/sections/reorder
export async function reorderSections(
  courseId: string,
  sectionNames: string[],
): Promise<SectionOperationResult> {
  const response = await apiAuth.patch<SectionOperationResult>(
    `/lessons/${courseId}/sections/reorder`,
    sectionNames,
  );
  return response.data;
}

// PATCH /lessons/:courseId/lessons/reorder
export async function reorderLessons(
  courseId: string,
  sectionName: string,
  lessonIds: string[],
): Promise<SectionOperationResult> {
  const response = await apiAuth.patch<SectionOperationResult>(
    `/lessons/${courseId}/lessons/reorder`,
    {
      sectionName,
      lessonIds,
    },
  );
  return response.data;
}
