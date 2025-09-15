import Link from "@/components/link";
import {  buttonVariants } from "@/components/ui/button";
import { Routes } from "@/constants/enums";
// import { db } from "@/lib/prisam";
import { ArrowRightCircle } from "lucide-react";
import Image from "next/image";

async function Hero() {

  // const prodact = await db.product.findFirst()
  return (
    <section className="bg-background text-foreground section-gap">
      <div className="container  grid grid-cols-1 md:grid-cols-2 items-center gap-4  mx-auto my-20 px-5 md:px-0">
        <div className=" md:py-10">
          <h1 className="m-10 text-4xl md:text-start text-center">slice into happiness</h1>
          <p className="m-10  md:text-start text-center">
            A golden, gooey masterpiece layered with three kinds of
            cheese—melting happiness in every bite.
          </p>
          <div className=" sm:m-10 flex sm:justify-start sm: justify-center">
            <Link
              href={Routes.MENU}
              className={`${buttonVariants({
              })} !rounded-full !text-lg p-2 w-34 h-11 md:w-40 md:h-12 hover:text-black transition-all duration-300`}
            >
              Order New <ArrowRightCircle className="!h-5 !w-5" />
            </Link>
            <Link
              href={Routes.ABOUT}
              className={`${buttonVariants({
              })} !rounded-full !bg-transparent w-34 h-11 md:w-40 md:h-12 !text-lg p-2  ml-5 border border-primary !text-primary hover:!text-black transition-all duration-300`}
            >
              Learn More <ArrowRightCircle className="!h-5 !w-5" />
            </Link>
          </div>
        </div>
        <div className=" relative hidden md:block h-full m-10">
          <Image
            src={"/assets/image/pizza5.jpeg"}
            alt="Pizza Image"
            fill
            loading="eager"
            priority={true}
            className=" object-contain"
          />
        </div>{" "}
      </div>
    </section>
  );
}

export default Hero;
