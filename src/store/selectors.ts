import useCartStore from "./slices/cart";
import useOrdersStore from "./slices/orders";
import useSettingsStore from "./slices/settings";
import useWarehouseStore from "./slices/warehouse";
import { cartStore } from "./slices/cart";
import { VegetableItem } from "../types/types";

export const useCartItems = () => useCartStore((state) => state.cart.items);
export const useOrders = () => useOrdersStore((state) => state.orders);
export const useSettings = () => useSettingsStore((state) => state.settings);
export const useWarehouseItems = () => useWarehouseStore((state) => state.warehouse.items);
export const useTheme = () => useSettingsStore((state) => state.settings.theme);
export const useShowEmpty = () => useSettingsStore((state) => state.settings.showEmpty);
export const useIsLoading = () => useCartStore((state) => state.cart.isLoading);



export const addToCart = (vegetable: VegetableItem) => cartStore().addToCart(vegetable);
export const removeFromCart = (vegetable: VegetableItem) => cartStore().removeFromCart(vegetable);
export const deleteFromCart = (vegetable: VegetableItem) => cartStore().deleteFromCart(vegetable);