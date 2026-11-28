'use server'

import prisma from '@/src/lib/prisma'
import { signToken } from '@/src/lib/auth'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

export async function loginCommand(
  _prevState: { error?: string; timestamp?: number } | null,
  formData: FormData
) {
  const username = formData.get('username') as string
  const password = formData.get('password') as string

  if (!username || !password) {
    return {
      error: 'A felhasználónév és a jelszó megadása kötelező!',
      timestamp: Date.now(),
    }
  }

  let user
  try {
    user = await prisma.user.findUnique({
      where: { username },
    })
  } catch (error) {
    console.error('Adatbázis hiba bejelentkezéskor:', error)
    return {
      error: 'Az adatbázis jelenleg nem elérhető.',
      timestamp: Date.now(),
    }
  }

  if (!user || user.password !== password) {
    return {
      error: 'Hibás felhasználónév vagy jelszó!',
      timestamp: Date.now(),
    }
  }

  const token = await signToken({ userId: user.id, username: user.username })
  const cookieStore = await cookies()

  cookieStore.set('token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24,
  })

  redirect('/')
}

export async function logoutCommand() {
  const cookieStore = await cookies()
  cookieStore.delete('token')
  redirect('/login')
}