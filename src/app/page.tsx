import Link from "next/link";
import { getCategories } from "@/src/actions/categories/queries";
import { getItems, getLowStockItems } from "@/src/actions/items/queries";
import { DatabaseError } from "../components/DatabaseError";

export default async function DashboardPage() {
  const [categoriesRes, itemsRes, lowStockRes] = await Promise.all([
    getCategories(),
    getItems(),
    getLowStockItems(),
  ]);

  const categories = categoriesRes.data ?? [];
  const items = itemsRes.data ?? [];
  const lowStockItems = lowStockRes.data ?? [];

  if (!categoriesRes.success || !itemsRes.success || !lowStockRes.success)
    return <DatabaseError />;

  return (
    <main className="space-y-8">
      {/* Fő statisztikák */}
      <div className="flex flex-wrap justify-center sm:justify-start gap-10 sm:gap-14 select-none pt-2">
        <div className="flex flex-col">
          <span className="text-sm text-txt-secondary">kategóriák</span>
          <span className="text-4xl text-txt">{categories.length}</span>
        </div>

        <div className="flex flex-col">
          <span className="text-sm text-txt-secondary">cikk</span>
          <span className="text-4xl text-txt">{items.length}</span>
        </div>

        <div className="flex flex-col">
          <span className="text-sm text-txt-secondary">kritikus</span>
          <span
            className={`text-4xl ${
              lowStockItems.length > 0 ? "text-err" : "text-ok"
            }`}
          >
            {lowStockItems.length}
          </span>
        </div>
      </div>

      {/* Kifogyóban lévő cikkek*/}
      <section className="rounded-[20px] bg-bg-light p-5 shadow-panel space-y-4">
        <div className="flex items-center justify-between select-none">
          <h2 className="text-lg text-txt-primary">kifogyóban lévő cikkek</h2>
          <Link
            href="/items"
            className="text-sm text-txt-primary hover:text-txt hover:-translate-y-0.5 transition-all duration-150"
          >
            összes cikk &rarr;
          </Link>
        </div>

        {lowStockItems.length === 0 ? (
          <div className="rounded-[7px] bg-bg-dark p-6 text-sm text-txt-secondary">
            minden készlet a minimum küszöb felett van.
          </div>
        ) : (
          <div className="space-y-2">
            {lowStockItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between rounded-[7px] bg-bg-dark px-4 py-3 text-sm"
              >
                <div>
                  <span className="text-txt">{item.name}</span>
                  <span className="ml-3 text-txt-secondary">
                    {item.category.name}
                  </span>
                </div>

                <div className="flex items-center gap-2 whitespace-nowrap">
                  <span className="text-err">{item.quantity} db</span>
                  <span className="text-txt-secondary">
                    (min. {item.minThreshold})
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Kategóriák */}
      <section className="rounded-[20px] bg-bg-light p-5 shadow-panel space-y-4">
        <div className="flex items-center justify-between select-none">
          <h2 className="text-lg text-txt-primary">kategória</h2>
          <Link
            href="/categories"
            className="text-sm text-txt-primary hover:text-txt hover:-translate-y-0.5 transition-all duration-150"
          >
            kezelés &rarr;
          </Link>
        </div>

        {categories.length === 0 ? (
          <div className="rounded-[7px] bg-bg-dark p-6 text-center text-txt-secondary text-sm">
            még nincsenek kategóriák.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className="flex items-center justify-between rounded-[7px] bg-bg-dark px-4 py-3 text-sm"
              >
                <span className="text-txt">{cat.name}</span>
                <span className="text-txt-secondary">
                  {cat.items.length} cikk
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
