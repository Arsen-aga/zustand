import { create } from 'zustand';
import { type CartSlice } from '../../types/types';
import { type Vegetable } from '../../types/types';
import { INITIAL_CART } from '../../mocks/cart';
import { immer } from 'zustand/middleware/immer';

const useCartStore = create<CartSlice>()(immer((set) => ({
  cart: { items: INITIAL_CART, isLoading: false },
  addToCart: (v: Vegetable) => set((state) => {
    state.cart.items[v]++;
  }),
  removeFromCart: (v: Vegetable) => set((state) => {
    state.cart.items[v]--;
  }),
  checkout: async () => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    set((state) => {
      state.cart.items = INITIAL_CART;
      state.cart.isLoading = false;
    });
  },
})));


export const cartStore = () => useCartStore.getState();
export default useCartStore;