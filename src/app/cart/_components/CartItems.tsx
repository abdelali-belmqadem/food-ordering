"use client";

import { Button } from "@/components/ui/button";
import { getDeliveryFee, getSubTotal } from "@/lib/cart";
import formatCurrency from "@/lib/formatters";
import {
  removeItemFromCart,
  selectCartItems,
} from "@/redux/features/cart/cartSlice";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { Trash2 } from "lucide-react";
import Image from "next/image";
import { useEffect } from "react";

function CartItems() {
  const cart = useAppSelector(selectCartItems);
  const dispatch = useAppDispatch();
  const subTotal = getSubTotal(cart);
  const deliveryFee = getDeliveryFee

  useEffect(()=>{
    localStorage.setItem('cartItems' , JSON.stringify(cart))
  },[cart]);

  return (
    <div className="space-y-4">
      {cart && cart.length > 0 ? (
        <>
          {" "}
          <ul className="space-y-4">
            {cart.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between p-4 border rounded-lg shadow-sm"
              >
                {/* Image + details */}
                <div className="flex items-center space-x-4">
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={60}
                    height={60}
                    className="rounded-md object-cover"
                  />
                  <div>
                    <h2 className="font-semibold">{item.name}</h2>
                    {item.size && (
                      <p className="text-sm text-gray-500">
                        Size: {item.size.name}
                      </p>
                    )}
                    {item.extra && item.extra.length > 0 && (
                      <p className="text-sm text-gray-500">
                        Extra:{" "}
                        {item.extra.map((ex) => (
                          <span key={ex.id}>
                            {ex.name} ({formatCurrency(ex.price)}){" "}
                          </span>
                        ))}
                      </p>
                    )}
                    <p className="text-sm text-gray-500">x{item.quantity}</p>
                  </div>
                </div>

                {/* Price + Remove */}
                <div className="flex items-center space-x-4">
                  <span className="font-semibold">
                    {formatCurrency(item.basePrice + (item.size?.price || 0))}
                  </span>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() =>
                      dispatch(removeItemFromCart({ id: item.id }))
                    }
                  >
                    <Trash2 className="w-5 h-5 text-red-500" />
                  </Button>
                </div>
              </li>
            ))}
          </ul>
          <div className="flex flex-col justify-end items-end pt-6">
            <span>
              {" "}
              SubTotal: <strong>{formatCurrency(subTotal)}</strong>{" "}
            </span>

              <span>
              {" "}
              Dellivery: <strong>{formatCurrency(deliveryFee)}</strong>{" "}
            </span>

              <span>
              {" "}
              Total: <strong>{formatCurrency(subTotal + deliveryFee)}</strong>{" "}
            </span>
          </div>
        </>
      ) : (
        <p className="text-center text-gray-500">
          There are no items in your cart. Add some 🍕
        </p>
      )}
    </div>
  );
}

export default CartItems;
