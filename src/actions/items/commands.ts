'use server'

import prisma from '@/src/lib/prisma'
import { revalidatePath } from 'next/cache'

export async function createItemCommand(formData: FormData) {
  try {
    const name = formData.get('name') as string
    const quantity = parseInt(formData.get('quantity') as string)
    const minThreshold = parseInt(formData.get('minThreshold') as string)
    const categoryId = parseInt(formData.get('categoryId') as string)

    if (!name || isNaN(quantity) || isNaN(categoryId)) {
      return { success: false, error: "Minden mező kitöltése kötelező!" }
    }

    await prisma.item.create({
      data: { name, quantity, minThreshold, categoryId },
    })

    revalidatePath('/items')
    revalidatePath('/')
    return { success: true }
  } catch (error) {
    if ((error as { code?: string })?.code === 'P2002') {
      return { success: false, error: 'Ilyen nevű cikk már létezik!' }
    }
    console.error("Hiba cikk létrehozásakor:", error)
    return { success: false, error: "Nem sikerült létrehozni a cikket." }
  }
}

export async function updateItemQuantityCommand(id: number, quantity: number) {
  try {
    await prisma.item.update({
      where: { id },
      data: { quantity },
    })

    revalidatePath('/items')
    revalidatePath('/')
    return { success: true }
  } catch (error) {
    console.error("Hiba mennyiség frissítésekor:", error)
    return { success: false, error: "Nem sikerült módosítani a mennyiséget." }
  }
}

export async function updateItemMinThresholdCommand(id: number, minThreshold: number) {
  try {
    await prisma.item.update({
      where: { id },
      data: { minThreshold },
    })

    revalidatePath('/items')
    revalidatePath('/')
    return { success: true }
  } catch (error) {
    console.error("Hiba minimum határ frissítésekor:", error)
    return { success: false, error: "Nem sikerült módosítani a minimum határt." }
  }
}

export async function updateItemNameCommand(id: number, name: string) {
  try {
    await prisma.item.update({
      where: { id },
      data: { name },
    })

    revalidatePath('/items')
    revalidatePath('/')
    return { success: true }
  } catch (error) {
    if ((error as { code?: string })?.code === 'P2002') {
      return { success: false, error: 'Ilyen nevű cikk már létezik!' }
    }
    console.error("Hiba a cikk nevének frissítésekor:", error)
    return { success: false, error: "Nem sikerült módosítani a cikk nevét." }
  }
}

export async function updateItemCategoryCommand(id: number, categoryId: number) {
  try {
    await prisma.item.update({
      where: { id },
      data: { categoryId },
    })

    revalidatePath('/items')
    revalidatePath('/')
    return { success: true }
  } catch (error) {
    console.error("Hiba a cikk kategóriájának frissítésekor:", error)
    return { success: false, error: "Nem sikerült módosítani a cikk kategóriáját." }
  }
}

export async function deleteItemCommand(id: number) {
  try {
    await prisma.item.delete({
      where: { id },
    })

    revalidatePath('/items')
    revalidatePath('/')
    return { success: true }
  } catch (error) {
    console.error("Hiba cikk törlésekor:", error)
    return { success: false, error: "Nem sikerült törölni az elemet." }
  }
}