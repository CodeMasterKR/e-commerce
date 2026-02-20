"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const adapter_pg_1 = require("@prisma/adapter-pg");
const bcrypt = __importStar(require("bcryptjs"));
require("dotenv/config");
const adapter = new adapter_pg_1.PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new client_1.PrismaClient({ adapter });
async function main() {
    const categories = await Promise.all([
        prisma.category.upsert({ where: { slug: 'electronics' }, update: {}, create: { name: 'Electronics', slug: 'electronics' } }),
        prisma.category.upsert({ where: { slug: 'clothing' }, update: {}, create: { name: 'Clothing', slug: 'clothing' } }),
        prisma.category.upsert({ where: { slug: 'books' }, update: {}, create: { name: 'Books', slug: 'books' } }),
        prisma.category.upsert({ where: { slug: 'home' }, update: {}, create: { name: 'Home & Garden', slug: 'home' } }),
    ]);
    const hash = await bcrypt.hash('admin123', 10);
    await prisma.user.upsert({
        where: { email: 'admin@shop.uz' },
        update: {},
        create: { name: 'Admin', email: 'admin@shop.uz', password: hash, role: 'ADMIN' },
    });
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
    ];
    for (const p of products) {
        await prisma.product.create({ data: p });
    }
    console.log('✅ Seed completed! 4 categories, 1 admin, 12 products');
}
main()
    .catch(console.error)
    .finally(() => prisma.$disconnect());
//# sourceMappingURL=seed.js.map