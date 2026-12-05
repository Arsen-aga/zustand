import { create } from 'zustand';
import { type WarehouseSlice, type Vegetable } from '../../types/types';
import { immer } from 'zustand/middleware/immer';
import { INITIAL_WAREHOUSE } from '../../mocks/warehouse';

const useWarehouseStore = create<WarehouseSlice>()(immer((set) => ({
  warehouse: { items: INITIAL_WAREHOUSE },
  increase: (v: Vegetable) => set((state) => {
    state.warehouse.items[v]++;
  }),
  decrease: (v: Vegetable) => set((state) => {
    state.warehouse.items[v]--;
  }),
  resetAll: () => set((state) => {
    state.warehouse.items = INITIAL_WAREHOUSE;
  }),
})));

export const warehouseStore = () => useWarehouseStore.getState();
export default useWarehouseStore;