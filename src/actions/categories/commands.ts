'use server'

import prisma from '@/src/lib/prisma'
import { revalidatePath } from 'next/cache'

export async function createCategoryCommand(formData: FormData) {
  try {
    const name = formData.get('name') as string
    const description = formData.get('description') as string

    if (!name) return { success: false, error: "A név megadása kötelező!" }

    await prisma.category.create({
      data: { name, description },
    })

    revalidatePath('/categories')
    revalidatePath('/')
    return { success: true }
  } catch (error) {
    if ((error as { code?: string })?.code === 'P2002') {
      return { success: false, error: 'Ilyen nevű kategória már létezik!' }
    }
    console.error("Hiba kategória létrehozásakor:", error)
    return { success: false, error: "Nem sikerült létrehozni a kategóriát." }
  }
}

export async function deleteCategoryCommand(id: number) {
  try {
    await prisma.category.delete({
      where: { id },
    })

    revalidatePath('/categories')
    revalidatePath('/')
    return { success: true }
  } catch (error) {
    console.error("Hiba kategória törlésekor:", error)
    return { success: false, error: "Nem sikerült törölni a kategóriát." }
  }
}

export async function updateCategoryDescriptionCommand(id: number, description: string | undefined) {
  try {
    await prisma.category.update({
      where: { id },
      data: { description },
    })

    revalidatePath('/categories')
    revalidatePath('/')
    return { success: true }
  } catch (error) {
    console.error("Hiba leírás frissítésekor:", error)
    return { success: false, error: "Nem sikerült módosítani a leírást." }
  }
}

export async function updateCategoryNameCommand(id: number, name: string | undefined) {
  try {
    await prisma.category.update({
      where: { id },
      data: { name },
    })

    revalidatePath('/categories')
    revalidatePath('/')
    return { success: true }
  } catch (error) {
    if ((error as { code?: string })?.code === 'P2002') {
      return { success: false, error: 'Ilyen nevű kategória már létezik!' }
    }
    console.error("Hiba a név frissítésekor:", error)
    return { success: false, error: "Nem sikerült módosítani a nevet." }
  }
}