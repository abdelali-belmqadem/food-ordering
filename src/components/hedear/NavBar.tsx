"use client";
import { Pages, Routes } from "@/constants/enums";
import { v4 as uuidv4 } from "uuid";
import Link from "../link";
import { Button, buttonVariants } from "../ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";

function Navbar() {
  const links = [
    { id: uuidv4(), title: "Menu", href: Routes.MENU },
    { id: uuidv4(), title: "About", href: Routes.ABOUT },
    { id: uuidv4(), title: "Contact", href: Routes.CONTACT },
    { id: uuidv4(), title: "Login", href: `${Routes.AUTH}/${Pages.LOGIN}` },
  ];

  const [isOpenMenu, setIsOpenMenu] = useState(false);

  return (
    <nav className="container mx-auto">
      <Button
        className="absolute top-9 mr-3 md:mr-10  right-20 lg:hidden z-11   "
        onClick={() => setIsOpenMenu(!isOpenMenu)}
      >
        {isOpenMenu ? (
          <X className="  !w-6 !h-6" />
        ) : (
          <Menu className=" !w-6 !h-6" />
        )}
      </Button>

      <ul
        className={`fixed lg:static  transition-all ${
          isOpenMenu ? "left-0 z-10" : "-left-full"
        } duration-300 lg:flex items-start   bg-emerald-900  top-0 justify-end  w-full   px-10 lg:px-0  text-amber-600 flex-col   lg:bg-transparent lg:items-center  lg:text-black lg:flex-row text-xl `}
      >
        {links.map((link) => (
          <li
            className={`${
              link.href === `${Routes.AUTH}/${Pages.LOGIN}`
                ? `${buttonVariants({
                    size: "lg",
                  })} !mx-2 !rounded-full !text-lg`
                : `  hover:text-primary duration-200  transition-colors`
            } text-accent  center my-6  lg:mr-15 font-semibold`}
            key={link.id}
            onClick={() => setIsOpenMenu(false)}
          >
            <Link href={`/${link.href}`}> {link.title}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;
