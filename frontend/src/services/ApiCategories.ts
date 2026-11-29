import { apiAuth } from "./ApiAuth";

// Types

export interface Category {
  _id: string;
  name: string;
  normalizedName: string;
  slug: string;
  description: string;
  image?: string;
  parentCategory: string | null;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface CategoryTreeNode {
  _id: string;
  name: string;
  children: CategoryTreeNode[];
}

export interface CreateCategoryPayload {
  name: string;
  description: string;
  image?: string | null;
  parentCategory?: string | null;
}

export type UpdateCategoryPayload = Partial<CreateCategoryPayload>;

// POST /categories
export async function create(
  payload: CreateCategoryPayload,
): Promise<Category> {
  const response = await apiAuth.post<Category>("/categories", payload);
  return response.data;
}

// GET /categories
export async function findAll(): Promise<Category[]> {
  const response = await apiAuth.get<Category[]>("/categories");
  return response.data;
}

// GET /categories/tree
export async function findTree(): Promise<CategoryTreeNode[]> {
  const response = await apiAuth.get<CategoryTreeNode[]>("/categories/tree");
  return response.data;
}

// GET /categories/slug/:slug
export async function findBySlug(slug: string): Promise<Category> {
  const response = await apiAuth.get<Category>(
    `/categories/slug/${encodeURIComponent(slug)}`,
  );
  return response.data;
}

// GET /categories/:id
export async function findOne(id: string): Promise<Category> {
  const response = await apiAuth.get<Category>(`/categories/${id}`);
  return response.data;
}

// PATCH /categories/:id
export async function update(
  id: string,
  payload: UpdateCategoryPayload,
): Promise<Category> {
  const response = await apiAuth.patch<Category>(`/categories/${id}`, payload);
  return response.data;
}

// DELETE /categories/:id
export async function remove(id: string): Promise<Category> {
  const response = await apiAuth.delete<Category>(`/categories/${id}`);
  return response.data;
}
