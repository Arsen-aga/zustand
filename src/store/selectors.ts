import useCartStore from "./slices/cart";
import useOrdersStore from "./slices/orders";
import useSettingsStore from "./slices/settings";
import useWarehouseStore from "./slices/warehouse";
import { cartStore } from "./slices/cart";

export const useCartItems = () => useCartStore((state) => state.cart.items);
export const useOrders = () => useOrdersStore((state) => state.orders);
export const useSettings = () => useSettingsStore((state) => state.settings);
export const useWarehouseItems = () => useWarehouseStore((state) => state.warehouse.items);
export const useTheme = () => useSettingsStore((state) => state.settings.theme);
export const useShowEmpty = () => useSettingsStore((state) => state.settings.showEmpty);
export const useIsLoading = () => useCartStore((state) => state.cart.isLoading);


export const increaseWarehouse = (id: string) => useWarehouseStore((state) => state.increaseWarehouse(id));
export const decreaseWarehouse = (id: string) => useWarehouseStore((state) => state.decreaseWarehouse(id));
export const addToCart = (id: string) => cartStore().addToCart(id);
export const removeFromCart = (id: string) => cartStore().removeFromCart(id);


export const findItemInCart = (id: string) => useCartStore().cart.items.find((item) => item.id === id);