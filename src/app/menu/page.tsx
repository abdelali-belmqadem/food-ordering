import MainHeading from "@/components/main-header";
import Menu from "@/components/menu/index";
import { getAllProducts, getProductByCategory } from "@/server/db/product";

async function MenuPage() {
  const categories = await getProductByCategory();
  const products = await getAllProducts();

  return (
    <main>
      <div className="container mx-auto px-4 py-8">
        {categories.map((category) => (
          <div key={category.id} className="mb-12">
            <MainHeading title={category.name} subtitle="" />

            <Menu
              items={products.filter(
                (product) => product.categoryId === category.id
              )}
            />
          </div>
        ))}
      </div>
    </main>
  );
}

export default MenuPage;
