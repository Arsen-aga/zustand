import { create } from 'zustand';
import { type CartSlice, VegetableItem } from '../../types/types';
import { immer } from 'zustand/middleware/immer';

const useCartStore = create<CartSlice>()(immer((set, get) => ({
  cart: { items: [], isLoading: false },
  addToCart: (vegetable: VegetableItem) => set((state) => {
    const findItem = state.cart.items.length && state.cart.items?.find((item) => item?.id === vegetable.id);
    if(state.cart.items.length === 0 || findItem === undefined) {
      state.cart.items.push({...vegetable, quantity: 1});
    }
    if(findItem) {
      findItem.quantity = findItem.quantity ? findItem.quantity + 1 : 1;
    }
  }),
  removeFromCart: (vegetable: VegetableItem) => set((state) => {
    const findItem = state.cart.items.length && state.cart.items.find((item) => item.id === vegetable.id);
    if(findItem) {
      findItem.quantity = (findItem.quantity ?? 0) - 1;
    }
  }),
  deleteFromCart: (vegetable: VegetableItem) => set((state) => {
    state.cart.items = state.cart.items.filter((item) => item.id !== vegetable.id);
  }),
  clearCart: () => set((state) => {
    state.cart.items = [];
  }),
  checkout: async () => {
    // await new Promise((resolve) => setTimeout(resolve, 1000));
    // set((state) => {
    //   state.cart.items = INITIAL_CART;
    //   state.cart.isLoading = false;
    // });
  },
  findItemInCart: (id: string) => get().cart.items.find((item) => item.id === id),
  getTotalPrice: () => get().cart.items.reduce((acc, item) => acc + (item.price ?? 0) * (item.quantity ?? 0), 0),
})));


export const cartStore = () => useCartStore.getState();
export default useCartStore;