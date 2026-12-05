export type Vegetable = 'tomatoes' | 'cucumbers' | 'potatoes' | 'carrots';

export interface WarehouseSlice {
  warehouse: { items: VegetableItem[] };
  increase: (v: Vegetable) => void;
  decrease: (v: Vegetable) => void;
  resetAll: () => void;
}

export interface CartSlice {
  cart: { items: Record<Vegetable, number>; isLoading: boolean };
  addToCart: (v: Vegetable) => void;
  removeFromCart: (v: Vegetable) => void;
  checkout: () => Promise<void>;
}

export interface Order {
  id: string;
  date: string;
  items: Record<Vegetable, number>;
  total: number;
}

export interface OrdersSlice {
  orders: Array<Order>;
  addOrder: (order: Order) => void;
}

export interface SettingsSlice {
  settings: { theme: 'light' | 'dark'; showEmpty: boolean };
  toggleTheme: () => void;
  toggleShowEmpty: () => void;
}

export type AppStore = WarehouseSlice & CartSlice & OrdersSlice & SettingsSlice;


export interface VegetableItem {
  id?: string;
  name: string;
  quantity?: number;
  price?: number;
}