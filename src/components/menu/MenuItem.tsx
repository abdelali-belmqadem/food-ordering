import formatCurrency from "@/lib/formatters";
import Image from "next/image";
import AddToCartButton from "./AddToCartButton";
import { ProductWithRelations } from "@/types/product";

function MenuItems({ item }: { item: ProductWithRelations }) {
  return (
    <li className="border p-4 m-2 rounded-lg hover:shadow-lg transition-shadow duration-300">
      <Image
        src={item.imageUrl}
        alt={item.name}
        width={60}
        height={60}
        loading="eager"
        priority={true}
        className="w-full h-60 object-contain mb-4 rounded"
      />
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-xl font-semibold mb-2 ml-2">{item.name}</h2>
        <strong className="text-lg text-primary font-bold mr-8">
          {formatCurrency(item.basePrice)}
        </strong>
      </div>
      <div className="flex flex-col justify-center items-center">
        <p className="text-md text-center text-accent  mb-4">
          {item.description}
        </p>
        <AddToCartButton item={item} />
      </div>
    </li>
  );
}

export default MenuItems;
