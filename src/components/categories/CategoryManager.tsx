"use client";

import { useState } from "react";
import { Modal } from "@/src/components/Modal";
import {
  createCategoryCommand,
  deleteCategoryCommand,
  updateCategoryDescriptionCommand,
  updateCategoryNameCommand,
} from "@/src/actions/categories/commands";
import { FeedbackBadge } from "../FeedbackBadge";
import { Spinner } from "../Spinner";

export interface CategoryWithItems {
  id: number;
  name: string;
  description: string | null;
  items: { id: number }[];
}

export function CategoryManager({
  categories,
}: {
  categories: CategoryWithItems[];
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] =
    useState<CategoryWithItems | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [feedback, setFeedback] = useState<{
    message: string;
    type: "error" | "success";
  } | null>(null);

  const openCreateModal = () => {
    setEditingCategory(null);
    setFeedback(null);
    setIsModalOpen(true);
  };

  const openEditModal = (category: CategoryWithItems) => {
    setEditingCategory(category);
    setFeedback(null);
    setIsModalOpen(true);
  };

  const handleSubmit = async (formData: FormData) => {
    setIsSubmitting(true);
    setFeedback(null);

    if (editingCategory) {
      const newName = (formData.get("name") as string).trim();
      const newDescription = (formData.get("description") as string).trim();

      if (!newName) {
        setFeedback({ message: "A név megadása kötelező!", type: "error" });
        setIsSubmitting(false);
        return;
      }

      if (newName !== editingCategory.name) {
        const res = await updateCategoryNameCommand(
          editingCategory.id,
          newName,
        );
        if (!res.success) {
          setFeedback({
            message: res.error ?? "Hiba a név módosításakor.",
            type: "error",
          });
          setIsSubmitting(false);
          return;
        }
      }

      if (newDescription !== (editingCategory.description ?? "")) {
        const res = await updateCategoryDescriptionCommand(
          editingCategory.id,
          newDescription || undefined,
        );
        if (!res.success) {
          setFeedback({
            message: res.error ?? "Hiba a leírás módosításakor.",
            type: "error",
          });
          setIsSubmitting(false);
          return;
        }
      }

      setFeedback({ message: "kategória frissítve", type: "success" });
    } else {
      const res = await createCategoryCommand(formData);
      if (!res.success) {
        setFeedback({
          message: res.error ?? "Hiba a létrehozáskor.",
          type: "error",
        });
        setIsSubmitting(false);
        return;
      }

      setFeedback({ message: "kategória létrehozva", type: "success" });
    }

    setIsSubmitting(false);
    setIsModalOpen(false);
  };

  const handleDelete = async (category: CategoryWithItems) => {
    setFeedback(null);
    const res = await deleteCategoryCommand(category.id);
    if (!res.success) {
      setFeedback({
        message:
          category.items.length > 0
            ? `A(z) "${category.name}" nem törölhető, mert ${category.items.length} cikk tartozik hozzá.`
            : (res.error ?? "Nem sikerült törölni a kategóriát."),
        type: "error",
      });
    } else {
      setFeedback({ message: "kategória törölve", type: "success" });
    }
  };

  return (
    <div className="space-y-5">
      <FeedbackBadge
        message={feedback?.message ?? null}
        type={feedback?.type ?? "error"}
        onClear={() => setFeedback(null)}
      />

      <div className="flex items-end justify-between select-none">
        <div>
          <h1 className="text-2xl text-txt-primary">kategóriák</h1>
          <p className="text-sm text-txt-secondary">
            összesen {categories.length} db
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="px-4 py-2 rounded-[7px] bg-bg-dark text-txt-primary hover:bg-[#191919] hover:text-txt active:bg-black text-sm transition-colors cursor-pointer shadow-panel"
        >
          + új kategória
        </button>
      </div>

      <div className="rounded-[20px] bg-bg-light p-4 shadow-panel overflow-x-auto">
        <table className="w-full text-left text-sm border-separate border-spacing-y-2">
          <thead className="text-txt-secondary select-none">
            <tr>
              <th className="px-4 pb-2 font-normal">név</th>
              <th className="px-4 pb-2 font-normal">leírás</th>
              <th className="px-4 pb-2 font-normal text-center">cikkek</th>
              <th className="px-4 pb-2 font-normal text-right">műveletek</th>
            </tr>
          </thead>
          <tbody>
            {categories.length === 0 ? (
              <tr>
                <td
                  colSpan={4}
                  className="px-4 py-8 text-center text-txt-secondary"
                >
                  még nincsenek kategóriák.
                </td>
              </tr>
            ) : (
              categories.map((category) => (
                <tr key={category.id} className="bg-bg-dark">
                  <td className="px-4 py-3 rounded-l-[7px] text-txt">
                    {category.name}
                  </td>
                  <td className="px-4 py-3 text-txt-primary">
                    {category.description || "—"}
                  </td>
                  <td className="px-4 py-3 text-center text-ok">
                    {category.items.length}
                  </td>
                  <td className="px-4 py-3 rounded-r-[7px] text-right space-x-4 whitespace-nowrap select-none">
                    <button
                      onClick={() => openEditModal(category)}
                      className="text-txt-primary hover:text-txt hover:-translate-y-0.5 inline-block transition-all duration-150 cursor-pointer"
                    >
                      szerkesztés
                    </button>
                    <button
                      onClick={() => handleDelete(category)}
                      className="text-txt-primary hover:text-err hover:-translate-y-0.5 inline-block transition-all duration-150 cursor-pointer"
                    >
                      törlés
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingCategory ? "kategória szerkesztése" : "új kategória"}
      >
        <form action={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label
              htmlFor="name"
              className="block text-sm mb-1.5 text-txt-secondary select-none"
            >
              név *
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              defaultValue={editingCategory?.name ?? ""}
              className="w-full px-3 py-2 rounded-[7px] bg-bg-dark text-txt outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="description"
              className="block text-sm mb-1.5 text-txt-secondary select-none"
            >
              leírás
            </label>
            <textarea
              id="description"
              name="description"
              rows={3}
              defaultValue={editingCategory?.description ?? ""}
              className="w-full px-3 py-2 rounded-[7px] bg-bg-dark text-txt outline-none resize-none"
            />
          </div>

          <div className="flex justify-end items-center gap-4 mt-2 select-none">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="text-sm text-txt-primary hover:text-txt transition-colors cursor-pointer"
            >
              mégse
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-4 py-2 rounded-[7px] bg-bg-dark text-txt-primary hover:bg-[#191919] hover:text-txt active:bg-black disabled:opacity-50 text-sm transition-colors cursor-pointer"
            >
              {isSubmitting ? <Spinner size="sm" /> : "mentés"}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
