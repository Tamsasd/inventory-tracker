'use server'

import prisma from '@/src/lib/prisma'

export async function getCategories() {
  try {
    const categories = await prisma.category.findMany({
      orderBy: { name: 'asc' },
      include: {
        items: true,
      },
    })
    return { success: true, data: categories }
  } catch (error) {
    console.error("Hiba a kategóriák lekérdezésekor:", error)
    return { success: false, error: "Nem sikerült betölteni a kategóriákat." }
  }
}