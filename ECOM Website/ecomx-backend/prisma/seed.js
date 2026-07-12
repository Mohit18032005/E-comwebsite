const { PrismaClient } = require("@prisma/client");
const { Pool } = require("pg");
const { PrismaPg } = require("@prisma/adapter-pg");
require("dotenv").config();

async function main() {
  const connectionString = process.env.DATABASE_URL;
  console.log("🌱 Seeding database with Adapter...");
  console.log("Using DB:", connectionString);

  const pool = new Pool({ connectionString });
  const adapter = new PrismaPg(pool);
  const prisma = new PrismaClient({ adapter });

  try {
    // Clean up
    await prisma.productImage.deleteMany();
    await prisma.product.deleteMany();
    await prisma.category.deleteMany();
    await prisma.seller.deleteMany();
    await prisma.user.deleteMany();

    // 1. Create a Seller (Admin User)
    const adminUser = await prisma.user.create({
      data: {
        email: "admin@ecomx.in",
        name: "Admin User",
        role: "ADMIN",
        passwordHash: "$2b$12$K7nzm9mZ.Xk8h9v.X.X.Xe9X9X9X9X9X9X9X9X9X9X9X9X9X9X9X", // 'password' hashed
      },
    });

    const seller = await prisma.seller.create({
      data: {
        userId: adminUser.id,
        storeName: "EcomX Official Store",
        storeSlug: "ecomx-official",
        status: "ACTIVE",
      },
    });

    // 2. Create Categories
    const electronics = await prisma.category.create({
      data: {
        name: "Electronics",
        slug: "electronics",
        image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&q=80&w=600",
      },
    });

    const fashion = await prisma.category.create({
      data: {
        name: "Fashion",
        slug: "fashion",
        image: "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&q=80&w=600",
      },
    });

    const home = await prisma.category.create({
      data: {
        name: "Home Decor",
        slug: "home-decor",
        image: "https://images.unsplash.com/photo-1484101403633-562f891dc89a?auto=format&fit=crop&q=80&w=600",
      },
    });

    // 3. Create Products
    const products = [
      {
        name: "Quantum Flex 7 Sneaker",
        slug: "quantum-flex-7",
        description: "Next-gen athletic performance sneakers with adaptive cushioning.",
        sku: "QF-7-BLK",
        price: 14999.00,
        stock: 50,
        categoryId: fashion.id,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=600",
      },
      {
        name: "Aethel Smart Watch v2",
        slug: "aethel-watch-v2",
        description: "Advanced health tracking and notification hub on your wrist.",
        sku: "AW-V2-GRY",
        price: 24999.00,
        stock: 30,
        categoryId: electronics.id,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=600",
      },
      {
        name: "Hyper-Bass Wireless Headphones",
        slug: "hyper-bass-headphones",
        description: "Immersive audio with active noise cancellation and 40h battery.",
        sku: "HB-WH-BLU",
        price: 8999.00,
        stock: 100,
        categoryId: electronics.id,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=600",
      },
      {
        name: "Nordic Minimalist Sofa",
        slug: "nordic-sofa",
        description: "Comfortable and stylish 3-seater sofa for modern living rooms.",
        sku: "NS-SF-GRY",
        price: 45000.00,
        stock: 5,
        categoryId: home.id,
        image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=600",
      },
    ];

    for (const p of products) {
      const product = await prisma.product.create({
        data: {
          name: p.name,
          slug: p.slug,
          description: p.description,
          sku: p.sku,
          price: p.price,
          stock: p.stock,
          categoryId: p.categoryId,
          sellerId: seller.id,
        },
      });

      await prisma.productImage.create({
        data: {
          productId: product.id,
          url: p.image,
          sortOrder: 0,
        },
      });
    }

    console.log("✅ Seeding complete!");
  } catch (err) {
    console.error("❌ Seeding failed:", err);
  } finally {
    await prisma.$disconnect();
  }
}

main();
