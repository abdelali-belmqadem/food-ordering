import MainHeading from "@/components/main-header";
import Menu from "@/components/menu";
import { getBestSellers } from "@/server/db/product";

async function BestSellers() {


  const bestSellers = await getBestSellers(3);



  return (
    <section>
      <div className="text-center mb-5">
        <MainHeading title={"Our Best Sellers"} subtitle={"checkkout"} />
      </div>

      <div>
   
        <Menu items={bestSellers} />
      </div>
    </section>
  );
}

export default BestSellers;
