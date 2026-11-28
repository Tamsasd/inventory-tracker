'use server'

import prisma from '@/src/lib/prisma'
import { signToken } from '@/src/lib/auth'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

export async function loginCommand(
  _prevState: { error?: string } | null,
  formData: FormData
) {
  const username = formData.get('username') as string
  const password = formData.get('password') as string

  if (!username || !password) {
    return { error: 'A felhasználónév és a jelszó megadása kötelező!' }
  }

  const user = await prisma.user.findUnique({
    where: { username },
  })

  if (!user || user.password !== password) {
    return { error: 'Hibás felhasználónév vagy jelszó!' }
  }

  const token = await signToken({ userId: user.id, username: user.username })
  const cookieStore = await cookies()

  cookieStore.set('token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24, // 24 óra
  })

  redirect('/')
}

export async function logoutCommand() {
  const cookieStore = await cookies()
  cookieStore.delete('token')
  redirect('/login')
}