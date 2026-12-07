export type Vegetable = 'tomatoes' | 'cucumbers' | 'potatoes' | 'carrots';

export interface VegetableItem {
  id?: string;
  name: string;
  quantity?: number;
  price?: number;
}

export interface WarehouseSlice {
  warehouse: { items: VegetableItem[] };
  increaseWarehouse: (id: string) => void;
  decreaseWarehouse: (id: string) => void;
  resetAll: () => void;
}

export interface CartSlice {
  cart: { items: VegetableItem[]; isLoading: boolean };
  addToCart: (id: string) => void;
  removeFromCart: (id: string) => void;
  checkout: () => Promise<void>;
}

export interface Order {
  id: string;
  date: string;
  items: VegetableItem[];
  total: number;
}

export interface OrdersSlice {
  orders: Order[];
  addOrder: (order: Order) => void;
}

export interface SettingsSlice {
  settings: { theme: 'light' | 'dark'; showEmpty: boolean };
  toggleTheme: () => void;
  toggleShowEmpty: () => void;
}

