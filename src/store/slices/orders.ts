import { create } from 'zustand';
import { type OrdersSlice, type Order } from '../../types/types';
import { immer } from 'zustand/middleware/immer';
import { INITIAL_ORDERS } from '../../mocks/orders';


const useOrdersStore = create<OrdersSlice>()(immer((set) => ({
  orders: INITIAL_ORDERS,
  addOrder: (order: Order) => set((state) => ({ orders: [...state.orders, order] })),
})));

export const ordersStore = () => useOrdersStore.getState();
export default useOrdersStore;