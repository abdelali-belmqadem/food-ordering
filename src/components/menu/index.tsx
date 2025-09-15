import { ProductWithRelations } from "@/types/product";
import MenuItems from "./MenuItem";

function Menu({ items }: { items: ProductWithRelations[] }) {
  return items.length > 0 ? (
    <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-1  ">
      {items.map((item) => (
        <MenuItems key={item.id} item={item} />
      ))}
    </ul>
  ) : (
    <p className="text-center text-lg text-muted-foreground">
      No items available{items.length}
    </p>
  );
}

export default Menu;
