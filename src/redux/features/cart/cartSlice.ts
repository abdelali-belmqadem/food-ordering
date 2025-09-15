import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "@/redux/store";
import { Size, Extras } from "@prisma/client";
import { useAppSelector } from "@/redux/hooks";

export type CartItem = {
  name: string;
  id: string;
  image: string;
  basePrice: number;
  quantity?: number;
  size?: Size;
  extra?: Extras[];
};

type CartState = {
  items: CartItem[];
};

const initialCartItmes = localStorage.getItem('cartItems');
const initialState: CartState = {
  items: initialCartItmes ?  JSON.parse(initialCartItmes) : [],
};

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addCartItem: (state, action: PayloadAction<CartItem>) => {
      const existingItem = state.items.find(
        (item) => item.id === action.payload.id
      );
      if (existingItem) {
        existingItem.quantity = (existingItem.quantity || 0) + 1;
        existingItem.extra = action.payload.extra;
        existingItem.size = action.payload.size;
      } else {
        state.items.push({ ...action.payload, quantity: 1 });

      }
    },

    removeCartItem: (state, action: PayloadAction<{ id: string }>) => {
      const item = state.items.find((si) => si.id === action.payload.id);

      if (item) {
        if (item.quantity === 1) {
            state.items = state.items.filter((st) => st.id !== action.payload.id);
        } else {
          item.quantity! -= 1;
        }
      }
    },

    removeItemFromCart: (state, action: PayloadAction<{ id: string }>) => {
      state.items = state.items.filter(
        (st) => st.id !== action.payload.id
      );
    },
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const { addCartItem, removeCartItem, removeItemFromCart, clearCart } =
  cartSlice.actions;

export default cartSlice.reducer;

export const selectCartItems = (state: RootState) => state.cart.items;
