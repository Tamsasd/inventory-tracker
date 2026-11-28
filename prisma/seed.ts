import { PrismaClient } from '@prisma/client'
import { Pool } from 'pg'
import { PrismaPg } from '@prisma/adapter-pg'
import 'dotenv/config'

const connectionString = process.env.DATABASE_URL
const pool = new Pool({ connectionString })
const adapter = new PrismaPg(pool)
const prisma = new PrismaClient({ adapter })

async function main() {
  const count = await prisma.category.count(); if (count > 0) return

  await prisma.user.upsert({
    where: { username: 'admin' },
    update: {},
    create: {
      username: 'admin',
      password: 'admin',
    },
  })

  const category1 = await prisma.category.create({
    data: {
      name: 'Tartós élelmiszerek',
      description: 'Konzervek, befőttek, szószok'
    },
  })

  const category2 = await prisma.category.create({
    data: {
      name: 'Tisztítószerek',
      description: 'Felület- és eszköztisztítók, vegyszerek'
    },
  })

  await prisma.item.createMany({
    data: [
      {
        name: 'Papírtörlő',
        quantity: 5,
        minThreshold: 2,
        categoryId: category2.id,
      },
      {
        name: 'Nedves törlőkendő',
        quantity: 1,
        minThreshold: 3,
        categoryId: category2.id,
      },
      {
        name: 'Mosogatógép kapszula (doboz)',
        quantity: 3,
        minThreshold: 1,
        categoryId: category2.id,
      },
      {
        name: 'Tonhal konzerv',
        quantity: 5,
        minThreshold: 2,
        categoryId: category1.id,
      },
      {
        name: 'Mustár',
        quantity: 2,
        minThreshold: 1,
        categoryId: category1.id,
      },
    ],
  })
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })