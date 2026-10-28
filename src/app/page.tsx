import { getCategories } from "@/src/actions/categories/queries";
import { getItems } from "@/src/actions/items/queries";
import { connection } from "next/server";

export default async function Home() {
  await connection();

  const categoriesRes = await getCategories();
  const itemsRes = await getItems();

  return (
    <main style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h2>Kategóriák:</h2>
      <pre>{JSON.stringify(categoriesRes, null, 2)}</pre>

      <h2>Cikkek:</h2>
      <pre>{JSON.stringify(itemsRes, null, 2)}</pre>
    </main>
  );
}
