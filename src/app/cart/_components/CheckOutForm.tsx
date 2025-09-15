"use client"
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getTotalAmount } from "@/lib/cart";
import formatCurrency from "@/lib/formatters";
import { selectCartItems } from "@/redux/features/cart/cartSlice";
import { useAppSelector } from "@/redux/hooks";

function CheckoutForm() {
    const cart = useAppSelector(selectCartItems)
  const    totalAmount = getTotalAmount(cart)
  return (
cart && cart.length > 0 &&  ( 
<div className="grid gap-6 bg-gray-100 rounded-md p-4">
      <h2 className="text-2xl text-black font-semibold">checkout</h2>
      <form>
        <div className="grid gap-4">
          
             <div className="grid  gap-2">
            <Label htmlFor="phone">Phone</Label>
            <Input
              id="phone"
              placeholder="Entre your Phone"
              type="text"
              name="phone"
            ></Input>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="address">Street Address</Label>
            <Input
              id="address"
              placeholder="Entre your address"
              type="text"
              name="address"
            ></Input>
          </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="grid gap-1">
            <Label htmlFor="postal-code">Postal Code</Label>
            <Input
              id="postal-code"
              placeholder="Entre postal code"
              type="text"
              name="postal-code"
            ></Input>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="City">City</Label>
            <Input
              id="City"
              placeholder="Entre your City"
              type="text"
              name="City"
            ></Input>
          </div></div>
           <div className="grid gap-2">
            <Label htmlFor="Country">Country</Label>
            <Input
              id="Country"
              placeholder="Entre your Country"
              type="text"
              name="Country"
            ></Input>
          </div>
        </div>
        <Button className="w-full my-4">Pay {formatCurrency(totalAmount)}</Button>
      </form>
</div> 
  )
);
}

export default CheckoutForm;
