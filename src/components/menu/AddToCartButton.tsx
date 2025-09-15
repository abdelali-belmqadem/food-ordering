"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import Image from "next/image";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import formatCurrency from "@/lib/formatters";
import { ProductWithRelations } from "@/types/product";
import { useActionState, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  addCartItem,
  removeCartItem,
  removeItemFromCart,
  selectCartItems,
} from "@/redux/features/cart/cartSlice";
import { Extras, ProductSize, Size } from "@prisma/client";
import { getItemQuantity } from "@/lib/cart";

export function AddToCartButton({ item }: { item: ProductWithRelations }) {
  const cart = useAppSelector(selectCartItems);
  const quantity = getItemQuantity(item.id, cart);
  const defaultSize =
    cart.find((element) => element.id === item.id)?.size ||
    item.sizes.find((size) => size.name === ProductSize.SMALL);
  const [selectedSize, setSelectedSize] = useState<Size>(defaultSize!);

  const defaultExtras =
    cart.find((element2) => element2.id === item.id)?.extra || [];
  const [selectedExtra, setSelectedExtra] = useState<Extras[]>(defaultExtras!);
  const dispatch = useAppDispatch();

  let totalPrice = item.basePrice;
  if (selectedSize) {
    totalPrice += selectedSize.price;
  }

  if (selectedExtra.length > 0) {
    for (const extrap of selectedExtra) {
      totalPrice += extrap.price;
    }
  }

  const handelAddtoCart = () => {
    dispatch(
      addCartItem({
        name: item.name,
        id: item.id,
        image: item.imageUrl,
        basePrice: item.basePrice,
        size: selectedSize,
        extra: selectedExtra,
      })
    );
  };

  return (
    <Dialog>
      <form>
        <DialogTrigger asChild>
          <Button
            className="bg-primary text-white text-xl hover:bg-primary/90 rounded-full"
            type="button"
            size="lg"
          >
            Add To Cart
          </Button>
        </DialogTrigger>

        <DialogContent className="sm:max-w-[425px] max-h-[80vh] overflow-y-auto">
          <DialogHeader className="flex items-center">
            <Image
              src={item.imageUrl}
              alt={item.name}
              width={60}
              height={60}
              loading="eager"
              priority={true}
              className="w-full h-60 object-contain mb-4 rounded"
            />
            <DialogTitle className="text-black"> {item.name}</DialogTitle>
            <DialogDescription className="text-accent">
              {item.description}
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-2 mb-6">
            <PickSize
              item={item}
              size={item.sizes}
              selectedSize={selectedSize}
              setSelectedSize={setSelectedSize}
            />

            <div className="flex flex-col gap-2 mb-6">
              <AllExtras
                extras={item.extras}
                selectedExtra={selectedExtra}
                setSelectedExtra={setSelectedExtra}
              />
            </div>
          </div>

          <DialogFooter>
            {quantity === 0 ? (
              <Button
                type="submit"
                onClick={() => handelAddtoCart()}
                className="w-full h-10"
              >
                Add To Cart {formatCurrency(totalPrice)}
              </Button>
            ) : (
              <ChoseQuantity quantity={quantity} item={item} selectedSize={selectedSize} selectedExtra={selectedExtra} />
            )}
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  );
}
export default AddToCartButton;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function PickSize({
  item,
  size,
  selectedSize,
  setSelectedSize,
}: {
  selectedSize: Size;
  setSelectedSize: React.Dispatch<React.SetStateAction<Size>>;
  item: ProductWithRelations;
  size: Size[];
}) {
  return (
    <div className="mb-6  ">
      <div className="flex justify-center items-center mb-6">
        <Label htmlFor="Pick-your-size" className=" !text-center ">
          Pick your size
        </Label>
      </div>
      <RadioGroup id="Pick-your-size" defaultValue="">
        {size.map((sizeoption) => (
          <div
            key={sizeoption.id}
            className="flex items-center space-x-2 border border-gray-100 rounded-md p-2"
          >
            <RadioGroupItem
              className="size-5 rounded-full border-3 cursor-pointer data-[state=checked]:bg-primary"
              defaultValue={selectedSize.name}
              checked={selectedSize.id === sizeoption.id}
              value={sizeoption.name}
              id={sizeoption.id}
              onClick={() => setSelectedSize(sizeoption)}
            />
            <Label
              htmlFor={sizeoption.id}
              className="text-md font-normal cursor-pointer"
            >
              {sizeoption.name}{" "}
              {formatCurrency(sizeoption.price + item.basePrice)}
            </Label>
          </div>
        ))}
      </RadioGroup>
    </div>
  );
}

function AllExtras({
  extras,
  selectedExtra,
  setSelectedExtra,
}: {
  selectedExtra: Extras[];
  setSelectedExtra: React.Dispatch<React.SetStateAction<Extras[]>>;
  extras: Extras[];
}) {
  const handleExtra = (extrav: Extras) => {
    if (selectedExtra.find((e) => e.id === extrav.id)) {
      const filtredSlectedExtras = selectedExtra.filter(
        (ex) => ex.id !== extrav.id
      );
      setSelectedExtra(filtredSlectedExtras);
    } else {
      setSelectedExtra((px) => [...px, extrav]);
    }
  };

  return (
    <>
      <div className="flex justify-center items-center my-2">
        <Label htmlFor="Any-extras" className=" !text-center ">
          Any extras?
        </Label>
      </div>

      {extras.map((extra) => (
        <div
          key={extra.id}
          className="flex items-center space-y-0 space-x-2 border border-gray-100 rounded-md p-2"
        >
          <Checkbox
            id={extra.id}
            onClick={() => handleExtra(extra)}
            checked={Boolean(selectedExtra.find((e) => e.id === extra.id))}
            className=""
          />
          <Label htmlFor={extra.id} className="text-md font-normal">
            {extra.name} {formatCurrency(extra.price)}
          </Label>
        </div>
      ))}
    </>
  );
}

function ChoseQuantity({
  quantity,
  item,
  selectedSize,
  selectedExtra,
}: {
  quantity: number;
  item: ProductWithRelations;
  selectedSize:Size  ;
  selectedExtra: Extras[] ;
}) {
  const dispatch = useAppDispatch();
  return (
    <div className="flex flex-col w-full justify-center items-center">
      <div className="flex justify-center items-center m-2">
        <Button
          type="button"
          size="sm"
          className="text-2xl h-6 m-2 bg-transparent hover:text-white text-black border rounded-20 border-amber-700"
          onClick={()=>dispatch(removeCartItem({id : item.id}))}
          >
          -
        </Button>
        <samp className="text-lg h-6 m-2 ">{quantity} cart</samp>
        <Button
          type="button"
          size="sm"
          className="text-2xl h-6 m-2 bg-transparent hover:text-white text-black border rounded-20 border-amber-700"
          onClick={() =>
            dispatch(
              addCartItem({
                name: item.name,
                id: item.id,
                image: item.imageUrl,
                basePrice: item.basePrice,
                size: selectedSize,
                extra: selectedExtra,
              })
            )
          }
        >
          +
        </Button>
      </div>
      <Button
        type="button"
        size="sm"
        className="w-20 h-10 self-center"
        onClick={() => dispatch(removeItemFromCart({ id: item.id }))}
      >
        Remove
      </Button>
    </div>
  );
}
