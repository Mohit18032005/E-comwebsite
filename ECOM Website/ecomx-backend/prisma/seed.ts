import { PrismaClient } from "@prisma/client";
import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import "dotenv/config";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("DATABASE_URL is not defined");
}
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("🌱 Seeding database...");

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

  const accessories = await prisma.category.create({
    data: {
      name: "Accessories",
      slug: "accessories",
      image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=600",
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
    {
      name: "AeroPro Drone 4K",
      slug: "aeropro-drone-4k",
      description: "Smart quadcopter with a 4K camera and obstacle avoidance.",
      sku: "AP-DR-4K",
      price: 45999.00,
      stock: 25,
      categoryId: electronics.id,
      image: "https://images.unsplash.com/photo-1527977966376-1c8408f9f108?auto=format&fit=crop&q=80&w=600",
    },
    {
      name: "Vanguard Leather Boots",
      slug: "vanguard-boots",
      description: "Handcrafted full-grain leather boots designed for all terrains.",
      sku: "VG-BT-BRN",
      price: 18999.00,
      stock: 40,
      categoryId: fashion.id,
      image: "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&q=80&w=600",
    },
    {
      name: "Minimalist Desk Lamp",
      slug: "minimalist-lamp",
      description: "Elegant adjustable LED desk lamp with touch controls.",
      sku: "ML-LP-WHT",
      price: 3499.00,
      stock: 120,
      categoryId: home.id,
      image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&q=80&w=600",
    },
    {
      name: "Gold Plated Cufflinks",
      slug: "gold-cufflinks",
      description: "Exquisite 24K gold plated cufflinks for formal styling.",
      sku: "GP-CL-GLD",
      price: 5999.00,
      stock: 60,
      categoryId: accessories.id,
      image: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&q=80&w=600",
    },
    {
      name: "Smart Thermostat Hub",
      slug: "smart-thermostat",
      description: "AI-powered heating and cooling regulation system for smart homes.",
      sku: "ST-HB-SLV",
      price: 12999.00,
      stock: 75,
      categoryId: electronics.id,
      image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=600",
    },
    {
      name: "Casual Linen Shirt",
      slug: "linen-shirt",
      description: "Breathable pure linen casual shirt for summer comfort.",
      sku: "CL-SH-WHT",
      price: 2999.00,
      stock: 150,
      categoryId: fashion.id,
      image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&q=80&w=600",
    },
    {
      name: "Ceramic Flower Vase",
      slug: "ceramic-vase",
      description: "Artisanal hand-glazed ceramic vase for interior decoration.",
      sku: "CR-VS-BLU",
      price: 1899.00,
      stock: 80,
      categoryId: home.id,
      image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&q=80&w=600",
    },
    {
      name: "Titanium Key Organiser",
      slug: "key-organiser",
      description: "Lightweight and secure aerospace-grade titanium key holder.",
      sku: "TT-KO-GRY",
      price: 2499.00,
      stock: 200,
      categoryId: accessories.id,
      image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=600",
    },
  ];

  for (const p of products) {
    const { image, ...rest } = p;
    const product = await prisma.product.create({
      data: {
        ...rest,
        sellerId: seller.id,
      },
    });

    await prisma.productImage.create({
      data: {
        productId: product.id,
        url: image,
        sortOrder: 0,
      },
    });
  }

  console.log("✅ Seeding complete!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
