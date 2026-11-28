'use server'

import prisma from "@/src/lib/prisma"

export async function getItems() {
  try {
    const items = await prisma.item.findMany({
      orderBy: { name: 'asc' },
      include: {
        category: true,
      },
    })
    return { success: true, data: items }
  } catch (error) {
    console.error("Hiba a cikkek lekérdezésekor:", error)
    return { success: false, error: "Nem sikerült betölteni a cikkeket." }
  }
}

export async function getLowStockItems() {
  try {
    const items = await prisma.item.findMany({
      include: { category: true },
    })

    const lowStockItems = items.filter((item) => item.quantity <= item.minThreshold)

    return { success: true, data: lowStockItems }
  } catch (error) {
    console.error("Hiba a kritikus készlet lekérdezésekor:", error)
    return { success: false, error: "Nem sikerült lekérdezni a kritikus készletet." }
  }
}