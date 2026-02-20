import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
import * as bcrypt from 'bcryptjs'
import 'dotenv/config'

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL as string })
const prisma = new PrismaClient({ adapter })

async function main() {
  // Categories
  const categories = await Promise.all([
    prisma.category.upsert({ where: { slug: 'electronics' }, update: {}, create: { name: 'Electronics', slug: 'electronics' } }),
    prisma.category.upsert({ where: { slug: 'clothing' }, update: {}, create: { name: 'Clothing', slug: 'clothing' } }),
    prisma.category.upsert({ where: { slug: 'books' }, update: {}, create: { name: 'Books', slug: 'books' } }),
    prisma.category.upsert({ where: { slug: 'home' }, update: {}, create: { name: 'Home & Garden', slug: 'home' } }),
  ])

  // Admin user
  const hash = await bcrypt.hash('admin123', 10)
  await prisma.user.upsert({
    where: { email: 'admin@shop.uz' },
    update: {},
    create: { name: 'Admin', email: 'admin@shop.uz', password: hash, role: 'ADMIN' },
  })

  // Sample products
  const products = [
    { name: 'iPhone 15 Pro', description: 'Apple iPhone 15 Pro 256GB', price: 13500000, stock: 10, categoryId: categories[0].id },
    { name: 'Samsung Galaxy S24', description: 'Samsung Galaxy S24 128GB', price: 10800000, stock: 15, categoryId: categories[0].id },
    { name: 'MacBook Air M3', description: 'Apple MacBook Air 13" M3 chip', price: 22000000, stock: 5, categoryId: categories[0].id },
    { name: 'AirPods Pro', description: 'Apple AirPods Pro 2nd Gen', price: 3200000, stock: 20, categoryId: categories[0].id },
    { name: "Men's T-Shirt", description: 'Cotton casual t-shirt', price: 120000, stock: 50, categoryId: categories[1].id },
    { name: "Women's Dress", description: 'Summer floral dress', price: 280000, stock: 30, categoryId: categories[1].id },
    { name: 'Sneakers', description: 'Nike Air Max 270', price: 950000, stock: 25, categoryId: categories[1].id },
    { name: 'Clean Code', description: 'Robert C. Martin - Clean Code', price: 85000, stock: 40, categoryId: categories[2].id },
    { name: 'The Pragmatic Programmer', description: 'David Thomas, Andrew Hunt', price: 95000, stock: 35, categoryId: categories[2].id },
    { name: 'Coffee Maker', description: 'Delonghi Espresso Machine', price: 1800000, stock: 8, categoryId: categories[3].id },
    { name: 'Desk Lamp', description: 'LED desk lamp with USB charging', price: 350000, stock: 20, categoryId: categories[3].id },
    { name: 'Wireless Keyboard', description: 'Logitech MX Keys', price: 980000, stock: 12, categoryId: categories[0].id },
  ]

  for (const p of products) {
    await prisma.product.create({ data: p })
  }

  console.log('✅ Seed completed! 4 categories, 1 admin, 12 products')
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
