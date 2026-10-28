import { getCategories } from "@/src/actions/categories/queries";
import { getItems } from "@/src/actions/items/queries";
import { Suspense } from "react";

async function InventoryData() {
  const categoriesRes = await getCategories();
  const itemsRes = await getItems();

  return (
    <>
      <h2>Kategóriák:</h2>
      <pre>{JSON.stringify(categoriesRes, null, 2)}</pre>

      <h2>Cikkek:</h2>
      <pre>{JSON.stringify(itemsRes, null, 2)}</pre>
    </>
  );
}

function LoadingPage() {
  return <p>Adatok betöltése...</p>;
}

export default function Home() {
  return (
    <main style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <Suspense fallback={<LoadingPage />}>
        <InventoryData />
      </Suspense>
    </main>
  );
}
