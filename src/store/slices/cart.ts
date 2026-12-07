import { create } from 'zustand';
import { type CartSlice } from '../../types/types';
import { INITIAL_CART } from '../../mocks/cart';
import { immer } from 'zustand/middleware/immer';

const useCartStore = create<CartSlice>()(immer((set, get) => ({
  cart: { items: INITIAL_CART, isLoading: false },
  addToCart: (id: string) => set((state) => {
    const findItem = state.cart.items.find((item) => item.id === id);
    if(findItem) {
      findItem.quantity = (findItem.quantity ?? 0) + 1;
      console.log('addToCart', findItem);
    }
  }),
  removeFromCart: (id: string) => set((state) => {
    const findItem = state.cart.items.find((item) => item.id === id);
    if(findItem) {
      findItem.quantity = (findItem.quantity ?? 0) - 1;
      console.log('removeFromCart', state.cart.items);
    }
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