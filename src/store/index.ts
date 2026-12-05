import { create } from 'zustand';
import { type AppStore } from '../types/types';
import { warehouseStore } from './slices/warehouse';
import { cartStore } from './slices/cart';
import { ordersStore } from './slices/orders';
import { settingsStore } from './slices/settings';


const useAppStore = create<AppStore>()(() => ({
  ...warehouseStore(),
  ...cartStore(),
  ...ordersStore(),
  ...settingsStore(),
}));


export const appStore = () => useAppStore.getState();

export default useAppStore;