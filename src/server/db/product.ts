import { db } from "@/lib/prisam";
import { cache } from "@/lib/cache";


export const getBestSellers = cache(
  (limit?: number | undefined) => {
    const bestSellers = db.product.findMany({
 
      orderBy: {
        orders: {
          _count: "desc", // 9 => 8 => 7 Sort by the number of related orders in descending order
        },
      },
      take: limit,
      include: {
        sizes: true,
        extras: true,
      },
    });

    return bestSellers;
  },
  ["best-sellers"],
  { revalidate: 60 * 60 }
);


export const getAllProducts = cache(
  () => {
    const allProducts = db.product.findMany({
            include: {
        sizes: true,
        extras: true,
      },
    });

    return allProducts;
  },
  ["allProducts"],
  { revalidate: 60 * 60 }
);

export const getProductByCategory = cache(
  () => {
    const ProductByCategory = db.category.findMany();

    return ProductByCategory;
  },
  ["Product-By-Category"],
  { revalidate: 60 * 60 }
);
