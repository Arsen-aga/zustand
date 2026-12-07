import { create } from 'zustand';
import { type WarehouseSlice } from '../../types/types';
import { immer } from 'zustand/middleware/immer';
import { INITIAL_WAREHOUSE } from '../../mocks/warehouse';

const useWarehouseStore = create<WarehouseSlice>()(immer((set) => ({
  warehouse: { items: INITIAL_WAREHOUSE },
  increaseWarehouse: (id: string) => set((state) => 
    (state.warehouse.items.find((item) => item.id === id)?.quantity ?? 0) + 1
  ),
  decreaseWarehouse: (id: string) => set((state) => {
    (state.warehouse.items.find((item) => item.id === id)?.quantity ?? 0) - 1
  }),
  resetAll: () => set((state) => {
    state.warehouse.items = INITIAL_WAREHOUSE;
  }),
})));

export const warehouseStore = () => useWarehouseStore.getState();
export default useWarehouseStore;