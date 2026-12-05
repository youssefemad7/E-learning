import { useState } from "react";
import type { FormEvent } from "react";
import Navbar from "../Component/layout/Navbar";
import Footer from "../Component/layout/Footer";
import { useCategories } from "../features/Categories/useCategories";
import { useCreateCategory } from "../features/Categories/useCreateCategory";
import { useUpdateCategory } from "../features/Categories/useUpdateCategory";
import { useDeleteCategory } from "../features/Categories/useDeleteCategory";

export default function AdminCategoriesPage() {
  const { data: categories = [], isPending, isError } = useCategories();
  const { create, isPending: creating } = useCreateCategory();
  const { update, isPending: updating } = useUpdateCategory();
  const { remove, isPending: deleting } = useDeleteCategory();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [parentCategory, setParentCategory] = useState("");
  const [editingId, setEditingId] = useState("");
  const [editingName, setEditingName] = useState("");
  const [editingDescription, setEditingDescription] = useState("");
  const [editingParentCategory, setEditingParentCategory] = useState("");

  const getDescendantIds = (categoryId: string) => {
    const descendants = new Set<string>();
    let currentParentIds = [categoryId];

    while (currentParentIds.length > 0) {
      const children = categories.filter(
        (category) =>
          category.parentCategory &&
          currentParentIds.includes(category.parentCategory),
      );

      const childIds = children
        .filter((category) => !descendants.has(category._id))
        .map((category) => category._id);

      childIds.forEach((id) => descendants.add(id));
      currentParentIds = childIds;
    }

    return descendants;
  };

  const handleCreate = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    create(
      {
        name: name.trim(),
        description: description.trim(),
        parentCategory: parentCategory || null,
      },
      {
        onSuccess: () => {
          setName("");
          setDescription("");
          setParentCategory("");
        },
      },
    );
  };

  const startEditing = (
    categoryId: string,
    currentName: string,
    currentDescription: string,
    currentParentCategory: string | null,
  ) => {
    setEditingId(categoryId);
    setEditingName(currentName);
    setEditingDescription(currentDescription);
    setEditingParentCategory(currentParentCategory ?? "");
  };

  const saveEdit = (categoryId: string) => {
    if (!editingName.trim() || !editingDescription.trim()) return;
    update(
      {
        id: categoryId,
        payload: {
          name: editingName.trim(),
          description: editingDescription.trim(),
          parentCategory: editingParentCategory || null,
        },
      },
      { onSuccess: () => setEditingId("") },
    );
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-sm font-semibold text-[#159b9d]">Administration</p>
          <h1 className="mt-1 text-3xl font-bold text-[#2D3E50]">
            Category management
          </h1>
          <p className="mt-2 text-muted-foreground">
            Create, edit, and organize the categories used by published courses.
          </p>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[360px_1fr]">
          <section className="rounded-2xl border border-border bg-card p-6">
            <h2 className="mb-5 text-xl font-bold">Create category</h2>
            <form onSubmit={handleCreate} className="space-y-4">
              <label className="block text-sm font-medium">
                Category name
                <input
                  required
                  maxLength={100}
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className="mt-2 w-full rounded-lg border border-border bg-background px-4 py-3"
                />
              </label>
              <label className="block text-sm font-medium">
                Description
                <textarea
                  required
                  rows={4}
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  className="mt-2 w-full rounded-lg border border-border bg-background px-4 py-3"
                />
              </label>
              <label className="block text-sm font-medium">
                Parent category
                <select
                  value={parentCategory}
                  onChange={(event) => setParentCategory(event.target.value)}
                  className="mt-2 w-full rounded-lg border border-border bg-background px-4 py-3"
                >
                  <option value="">No parent (root category)</option>
                  {categories.map((category) => (
                    <option key={category._id} value={category._id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </label>
              <button
                type="submit"
                disabled={creating || !name.trim() || !description.trim()}
                className="w-full rounded-lg bg-[#49BBBD] py-3 font-semibold text-white hover:bg-[#3da9ab] disabled:opacity-50"
              >
                {creating ? "Creating..." : "Create category"}
              </button>
            </form>
          </section>

          <section className="rounded-2xl border border-border bg-card p-6">
            <div className="mb-5 flex items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold">Existing categories</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {categories.length} categories
                </p>
              </div>
            </div>
            {isPending ? (
              <p className="py-8 text-center text-muted-foreground">
                Loading categories...
              </p>
            ) : isError ? (
              <p role="alert" className="py-8 text-center text-red-600">
                Unable to load categories.
              </p>
            ) : categories.length === 0 ? (
              <p className="py-8 text-center text-muted-foreground">
                No categories have been created yet.
              </p>
            ) : (
              <div className="space-y-3">
                {categories.map((category) => (
                  <article
                    key={category._id}
                    className="rounded-xl border border-border p-4"
                  >
                    {editingId === category._id ? (
                      <div className="space-y-3">
                        <label className="block text-sm font-medium">
                          Name
                          <input
                            value={editingName}
                            onChange={(event) =>
                              setEditingName(event.target.value)
                            }
                            className="mt-1 w-full rounded-lg border border-border bg-background p-3"
                          />
                        </label>
                        <label className="block text-sm font-medium">
                          Description
                          <textarea
                            rows={2}
                            value={editingDescription}
                            onChange={(event) =>
                              setEditingDescription(event.target.value)
                            }
                            className="mt-1 w-full rounded-lg border border-border bg-background p-3"
                          />
                        </label>
                        <label className="block text-sm font-medium">
                          Parent category
                          <select
                            value={editingParentCategory}
                            onChange={(event) =>
                              setEditingParentCategory(event.target.value)
                            }
                            className="mt-1 w-full rounded-lg border border-border bg-background p-3"
                          >
                            <option value="">No parent (root category)</option>

                            {categories
                              .filter((candidate) => {
                                const descendants = getDescendantIds(
                                  category._id,
                                );

                                return (
                                  candidate._id !== category._id &&
                                  !descendants.has(candidate._id)
                                );
                              })
                              .map((candidate) => (
                                <option
                                  key={candidate._id}
                                  value={candidate._id}
                                >
                                  {candidate.name}
                                </option>
                              ))}
                          </select>
                        </label>
                        <div className="flex flex-wrap justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => setEditingId("")}
                            className="rounded-lg border border-border px-4 py-2 text-sm"
                          >
                            Cancel
                          </button>
                          <button
                            type="button"
                            disabled={
                              updating ||
                              !editingName.trim() ||
                              !editingDescription.trim()
                            }
                            onClick={() => saveEdit(category._id)}
                            className="rounded-lg bg-[#49BBBD] px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
                          >
                            {updating ? "Saving..." : "Save changes"}
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="min-w-0 flex-1">
                          <h3 className="font-semibold text-[#2D3E50]">
                            {category.name}
                          </h3>
                          <p className="mt-1 text-sm text-muted-foreground">
                            {category.description || "No description"}
                          </p>
                          <p className="mt-2 break-all text-xs text-muted-foreground">
                            Slug: {category.slug}
                          </p>
                        </div>
                        <div className="flex shrink-0 gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              startEditing(
                                category._id,
                                category.name,
                                category.description ?? "",
                                category.parentCategory,
                              )
                            }
                            className="rounded-lg border border-border px-3 py-2 text-xs font-semibold"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            disabled={deleting}
                            onClick={() => {
                              if (
                                window.confirm(
                                  `Delete category "${category.name}"?`,
                                )
                              )
                                remove(category._id);
                            }}
                            className="rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 disabled:opacity-50"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    )}
                  </article>
                ))}
              </div>
            )}
            <p className="mt-5 text-xs text-muted-foreground">
              The backend remains responsible for preventing deletion of
              categories that are still in use or have child categories.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
