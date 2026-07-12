// src/modules/products/product.service.ts
import prisma from "../../config/database";

export const findAll = async () => {
  return await prisma.product.findMany({
    include: {
      images: true,
      category: true,
    },
    where: {
      isActive: true,
    },
  });
};

export const findById = async (id: string) => {
  return await prisma.product.findUnique({
    where: { id },
    include: {
      images: true,
      category: true,
      seller: {
        select: {
          storeName: true,
          storeSlug: true,
        },
      },
    },
  });
};
