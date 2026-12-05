import useAppStore from "./index";

export const useCartItems = () => useAppStore((state) => state.cart.items);
export const useOrders = () => useAppStore((state) => state.orders);
export const useSettings = () => useAppStore((state) => state.settings);
export const useWarehouse = () => useAppStore((state) => state.warehouse);
export const useTheme = () => useAppStore((state) => state.settings.theme);
export const useShowEmpty = () => useAppStore((state) => state.settings.showEmpty);
export const useIsLoading = () => useAppStore((state) => state.cart.isLoading);
