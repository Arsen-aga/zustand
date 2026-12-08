import { create } from 'zustand';
import { type WarehouseSlice } from '../../types/types';
import { immer } from 'zustand/middleware/immer';
import { INITIAL_WAREHOUSE } from '../../mocks/warehouse';
import { VegetableItem } from '../../types/types';

const useWarehouseStore = create<WarehouseSlice>()(immer((set) => ({
  warehouse: { items: INITIAL_WAREHOUSE },
  increaseWarehouse: (id: string) => set((state) => 
    (state.warehouse.items.find((item) => item.id === id)?.quantity ?? 0) + 1
  ),
  decreaseWarehouse: (vegetable: VegetableItem) => set((state) => {
    const item = state.warehouse.items.find((item) => item.id === vegetable?.id);
    if(item && item.quantity){
      item.quantity -= vegetable?.quantity ?? 0;
    }
  }),
  resetAll: () => set((state) => {
    state.warehouse.items = INITIAL_WAREHOUSE;
  }),
})));

export const warehouseStore = () => useWarehouseStore.getState();
export default useWarehouseStore;