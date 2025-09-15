"use client";
import { Routes } from "@/constants/enums";
import Link from "../link";
import { ShoppingCartIcon } from "lucide-react";
import { useAppSelector } from "@/redux/hooks";
import { selectCartItems } from "@/redux/features/cart/cartSlice";
import {getCartQuantity} from "@/lib/cart";

function CartButton() {
  const cartx = useAppSelector(selectCartItems);
  const cartQuantity = getCartQuantity(cartx);
  return (
    <div className="relative inline-block">
      <Link href={`/${Routes.CART}`} className="block relative group">
        <span className="bg-primary absolute -top-4  start-4 text-center  !w-6 !h-6 text-white font-bold  text-sl  rounded-full ">
          {cartQuantity}
        </span>
        <ShoppingCartIcon className=" !w-6 !h-6" />
      </Link>
    </div>
  );
}

export default CartButton;
