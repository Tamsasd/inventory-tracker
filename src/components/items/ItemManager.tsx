"use client";

import { useEffect, useRef, useState } from "react";
import { Modal } from "@/src/components/Modal";
import { FeedbackBadge } from "@/src/components/FeedbackBadge";
import { Spinner } from "@/src/components/Spinner";
import {
  createItemCommand,
  deleteItemCommand,
  updateItemCategoryCommand,
  updateItemMinThresholdCommand,
  updateItemNameCommand,
  updateItemQuantityCommand,
} from "@/src/actions/items/commands";

export interface ItemWithCategory {
  id: number;
  name: string;
  quantity: number;
  minThreshold: number;
  categoryId: number;
  category: {
    id: number;
    name: string;
  };
}

export interface SimpleCategory {
  id: number;
  name: string;
}

interface ItemManagerProps {
  items: ItemWithCategory[];
  categories: SimpleCategory[];
}

export function ItemManager({ items, categories }: ItemManagerProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<ItemWithCategory | null>(null);
  const [feedback, setFeedback] = useState<{
    message: string;
    type: "error" | "success";
  } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [pendingQuantities, setPendingQuantities] = useState<
    Record<number, number>
  >({});
  const timersRef = useRef<Record<number, ReturnType<typeof setTimeout>>>({});

  const [justSaved, setJustSaved] = useState(false);
  const savedTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const hasUnsaved = Object.keys(pendingQuantities).length > 0;

  useEffect(() => {
    document.title = hasUnsaved ? "*Inventory Tracker" : "Inventory Tracker";
    return () => {
      document.title = "Inventory Tracker";
    };
  }, [hasUnsaved]);

  const openCreateModal = () => {
    if (categories.length === 0) {
      setFeedback({
        message: "Előbb hozz létre legalább egy kategóriát!",
        type: "error",
      });
      return;
    }
    setEditingItem(null);
    setIsModalOpen(true);
  };

  const openEditModal = (item: ItemWithCategory) => {
    setEditingItem(item);
    setIsModalOpen(true);
  };

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      Object.values(timers).forEach(clearTimeout);
      if (savedTimerRef.current) {
        clearTimeout(savedTimerRef.current);
      }
    };
  }, []);

  const handleQuickQuantity = (item: ItemWithCategory, delta: number) => {
    const currentQty = pendingQuantities[item.id] ?? item.quantity;
    const nextQty = Math.max(0, currentQty + delta);
    if (nextQty === currentQty) return;

    setPendingQuantities((prev) => ({ ...prev, [item.id]: nextQty }));

    if (timersRef.current[item.id]) {
      clearTimeout(timersRef.current[item.id]);
    }

    timersRef.current[item.id] = setTimeout(async () => {
      delete timersRef.current[item.id];
      const res = await updateItemQuantityCommand(item.id, nextQty);

      if (!res.success) {
        setFeedback({
          message: res.error ?? "Nem sikerült módosítani a mennyiséget.",
          type: "error",
        });
      } else if (Object.keys(timersRef.current).length === 0) {
        setJustSaved(true);
        if (savedTimerRef.current) clearTimeout(savedTimerRef.current);
        savedTimerRef.current = setTimeout(() => setJustSaved(false), 2000);
      }

      if (!timersRef.current[item.id]) {
        setPendingQuantities((prev) => {
          const copy = { ...prev };
          delete copy[item.id];
          return copy;
        });
      }
    }, 400);
  };

  const handleSubmit = async (formData: FormData) => {
    setIsSubmitting(true);

    if (editingItem) {
      const name = (formData.get("name") as string).trim();
      const quantity = parseInt(formData.get("quantity") as string, 10);
      const minThreshold = parseInt(formData.get("minThreshold") as string, 10);
      const categoryId = parseInt(formData.get("categoryId") as string, 10);

      if (
        !name ||
        isNaN(quantity) ||
        isNaN(minThreshold) ||
        isNaN(categoryId)
      ) {
        setFeedback({
          message: "Minden mező kitöltése kötelező!",
          type: "error",
        });
        setIsSubmitting(false);
        return;
      }

      const updates: Promise<{ success: boolean; error?: string }>[] = [];

      if (name !== editingItem.name) {
        updates.push(updateItemNameCommand(editingItem.id, name));
      }
      if (quantity !== editingItem.quantity) {
        updates.push(updateItemQuantityCommand(editingItem.id, quantity));
      }
      if (minThreshold !== editingItem.minThreshold) {
        updates.push(
          updateItemMinThresholdCommand(editingItem.id, minThreshold),
        );
      }
      if (categoryId !== editingItem.categoryId) {
        updates.push(updateItemCategoryCommand(editingItem.id, categoryId));
      }

      const results = await Promise.all(updates);
      const failed = results.find((r) => !r.success);

      if (failed) {
        setFeedback({
          message: failed.error ?? "Hiba a mentés során.",
          type: "error",
        });
        setIsSubmitting(false);
        return;
      }

      setFeedback({ message: "cikk frissítve", type: "success" });
    } else {
      const res = await createItemCommand(formData);
      if (!res.success) {
        setFeedback({
          message: res.error ?? "Nem sikerült létrehozni a cikket.",
          type: "error",
        });
        setIsSubmitting(false);
        return;
      }
      setFeedback({ message: "cikk létrehozva", type: "success" });
    }

    setIsSubmitting(false);
    setIsModalOpen(false);
  };

  const handleDelete = async (item: ItemWithCategory) => {
    const res = await deleteItemCommand(item.id);
    if (!res.success) {
      setFeedback({
        message: res.error ?? "Nem sikerült törölni a cikket.",
        type: "error",
      });
    } else {
      setFeedback({ message: "cikk törölve", type: "success" });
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
          <h1 className="text-2xl text-txt-primary">cikkek</h1>
          <p className="text-sm text-txt-secondary">
            összesen {items.length} db
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-xs select-none min-w-18.75 text-right">
            {hasUnsaved ? (
              <span className="inline-flex items-center gap-1.5 text-txt-secondary">
                <Spinner size="sm" />
              </span>
            ) : (
              <></>
            )}
          </div>

          <button
            onClick={openCreateModal}
            className="px-4 py-2 rounded-[7px] bg-bg-dark text-txt-primary hover:bg-[#191919] hover:text-txt active:bg-black text-sm transition-colors cursor-pointer shadow-panel"
          >
            + új cikk
          </button>
        </div>
      </div>

      <div className="rounded-[20px] bg-bg-light p-4 shadow-panel overflow-x-auto">
        <table className="w-full text-left text-sm border-separate border-spacing-y-2">
          <thead className="text-txt-secondary select-none">
            <tr>
              <th className="px-4 pb-2 font-normal">név</th>
              <th className="px-4 pb-2 font-normal">kategória</th>
              <th className="px-4 pb-2 font-normal text-center">mennyiség</th>
              <th className="px-4 pb-2 font-normal text-center">min. küszöb</th>
              <th className="px-4 pb-2 font-normal text-right">műveletek</th>
            </tr>
          </thead>
          <tbody>
            {items.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="px-4 py-8 text-center text-txt-secondary"
                >
                  még nincsenek cikkek.
                </td>
              </tr>
            ) : (
              items.map((item) => {
                const displayedQty =
                  pendingQuantities[item.id] ?? item.quantity;
                const isLow = displayedQty <= item.minThreshold;

                return (
                  <tr key={item.id} className="bg-bg-dark">
                    <td className="px-4 py-3 rounded-l-[7px] text-txt">
                      {item.name}
                    </td>
                    <td className="px-4 py-3 text-txt-primary">
                      {item.category.name}
                    </td>
                    <td className="px-4 py-3 text-center select-none">
                      <div className="inline-flex items-center gap-3">
                        <button
                          onClick={() => handleQuickQuantity(item, -1)}
                          disabled={displayedQty <= 0}
                          className="text-txt-primary hover:text-err disabled:opacity-30 transition-colors cursor-pointer px-1"
                          aria-label="Csökkentés"
                        >
                          -
                        </button>
                        <span
                          className={`min-w-[2ch] text-center ${isLow ? "text-err" : "text-ok"}`}
                        >
                          {displayedQty}
                        </span>
                        <button
                          onClick={() => handleQuickQuantity(item, 1)}
                          className="text-txt-primary hover:text-ok disabled:opacity-30 transition-colors cursor-pointer px-1"
                          aria-label="Növelés"
                        >
                          +
                        </button>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-center text-txt-secondary">
                      {item.minThreshold}
                    </td>
                    <td className="px-4 py-3 rounded-r-[7px] text-right space-x-4 whitespace-nowrap select-none">
                      <button
                        onClick={() => openEditModal(item)}
                        className="text-txt-primary hover:text-txt hover:-translate-y-0.5 inline-block transition-all duration-150 cursor-pointer"
                      >
                        szerkesztés
                      </button>
                      <button
                        onClick={() => handleDelete(item)}
                        className="text-txt-primary hover:text-err hover:-translate-y-0.5 inline-block transition-all duration-150 cursor-pointer"
                      >
                        törlés
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingItem ? "cikk szerkesztése" : "új cikk"}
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
              defaultValue={editingItem?.name ?? ""}
              className="w-full px-3 py-2 rounded-[7px] bg-bg-dark text-txt outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="categoryId"
              className="block text-sm mb-1.5 text-txt-secondary select-none"
            >
              kategória *
            </label>
            <select
              id="categoryId"
              name="categoryId"
              required
              defaultValue={editingItem?.categoryId ?? categories[0]?.id}
              className="w-full px-3 py-2 rounded-[7px] bg-bg-dark text-txt outline-none cursor-pointer"
            >
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="quantity"
                className="block text-sm mb-1.5 text-txt-secondary select-none"
              >
                mennyiség *
              </label>
              <input
                id="quantity"
                name="quantity"
                type="number"
                min={0}
                required
                defaultValue={editingItem?.quantity ?? 1}
                className="w-full px-3 py-2 rounded-[7px] bg-bg-dark text-txt outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="minThreshold"
                className="block text-sm mb-1.5 text-txt-secondary select-none"
              >
                min. küszöb *
              </label>
              <input
                id="minThreshold"
                name="minThreshold"
                type="number"
                min={0}
                required
                defaultValue={editingItem?.minThreshold ?? 1}
                className="w-full px-3 py-2 rounded-[7px] bg-bg-dark text-txt outline-none"
              />
            </div>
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
              className="px-4 py-2 rounded-[7px] bg-bg-dark text-txt-primary hover:bg-[#191919] hover:text-txt active:bg-black disabled:opacity-50 text-sm transition-colors cursor-pointer min-w-21 flex justify-center"
            >
              {isSubmitting ? <Spinner size="sm" /> : "mentés"}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
