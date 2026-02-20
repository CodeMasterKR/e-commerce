"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const adapter_pg_1 = require("@prisma/adapter-pg");
require("dotenv/config");
const adapter = new adapter_pg_1.PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new client_1.PrismaClient({ adapter });
const imageMap = {
    'iPhone 15 Pro': 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&q=80',
    'Samsung Galaxy S24': 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&q=80',
    'MacBook Air M3': 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80',
    'AirPods Pro': 'https://images.unsplash.com/photo-1588423771073-b8903febb85b?w=600&q=80',
    "Men's T-Shirt": 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80',
    "Women's Dress": 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=80',
    'Sneakers': 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
    'Clean Code': 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&q=80',
    'The Pragmatic Programmer': 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&q=80',
    'Coffee Maker': 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80',
    'Desk Lamp': 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&q=80',
    'Wireless Keyboard': 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&q=80',
};
async function main() {
    let count = 0;
    for (const [name, imageUrl] of Object.entries(imageMap)) {
        const result = await prisma.product.updateMany({
            where: { name },
            data: { imageUrl },
        });
        if (result.count > 0) {
            console.log(`✅ ${name}`);
            count++;
        }
        else
            console.log(`⚠️  Not found: ${name}`);
    }
    console.log(`\nDone! Updated ${count} products.`);
}
main()
    .catch(console.error)
    .finally(() => prisma.$disconnect());
//# sourceMappingURL=update-images.js.map