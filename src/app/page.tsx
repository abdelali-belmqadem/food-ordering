import Hero from "./_contener/hero";
import BestSellers from "./_contener/bestSellers";
import { db } from "@/lib/prisam";
import About from "@/components/about";
import Contact from "@/components/contact";

export default async function Home() {
  // const upp = await db.product.updateMany({
  //   where: { imageUrl: { endsWith: ".jpg" } },
  //   data: {
  //     imageUrl: "https://pizzaditally.com/wp-content/uploads/2022/10/pizza.png",
  //   },
  // });

  // const up = await db.size.updateMany({
  //   where: { name: "SMALL" },
  //   data: {
  //     price: 0,
  //   },
  // });

  // const up2 = await db.size.updateMany({
  //   where: { name: "MEDIUM" },
  //   data: {
  //     price: 4,
  //   },
  // });

  // const up3 = await db.size.updateMany({
  //   where: { name: "LARGE" },
  //   data: {
  //     price: 8,
  //   },
  // });

  return (
    <main className="container  mx-auto lg:px-15 ">
      <Hero />
      <BestSellers />
      <About />
      <Contact />
    </main>
  );
}
