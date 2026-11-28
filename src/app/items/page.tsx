import { getItems } from "@/src/actions/items/queries";
import { getCategories } from "@/src/actions/categories/queries";
import { ItemManager } from "@/src/components/items/ItemManager";

export default async function ItemsPage() {
  const [itemsRes, categoriesRes] = await Promise.all([
    getItems(),
    getCategories(),
  ]);

  if (!itemsRes.success || !itemsRes.data) {
    return (
      <div className="rounded-[20px] bg-bg-light p-6 text-err shadow-panel">
        {itemsRes.error ?? "Nem sikerült betölteni a cikkeket."}
      </div>
    );
  }

  return (
    <ItemManager items={itemsRes.data} categories={categoriesRes.data ?? []} />
  );
}
