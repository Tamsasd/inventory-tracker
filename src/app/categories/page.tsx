import { getCategories } from "@/src/actions/categories/queries";
import { CategoryManager } from "@/src/components/categories/CategoryManager";
import { DatabaseError } from "@/src/components/DatabaseError";

export default async function CategoriesPage() {
  const res = await getCategories();

  if (!res.success || !res.data) return <DatabaseError />;

  if (!res.success || !res.data) {
    return (
      <div className="p-4 rounded-lg border border-red-500/30 bg-red-500/10 text-red-400">
        {res.error ?? "Nem sikerült betölteni a kategóriákat."}
      </div>
    );
  }

  return <CategoryManager categories={res.data} />;
}
