-- CreateEnum
CREATE TYPE "public"."ExtrasIngredients" AS ENUM ('CHEESE', 'BACON', 'MUSHROOMS', 'ONIONS', 'PEPPERS');

-- CreateTable
CREATE TABLE "public"."Extras" (
    "id" TEXT NOT NULL,
    "name" "public"."ProductSize" NOT NULL,
    "price" DOUBLE PRECISION NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "productId" TEXT NOT NULL,

    CONSTRAINT "Extras_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "public"."Extras" ADD CONSTRAINT "Extras_productId_fkey" FOREIGN KEY ("productId") REFERENCES "public"."Product"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
