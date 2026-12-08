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
  decreaseWarehouse: (vegetable: VegetableItem) => void;
  resetAll: () => void;
}

export interface CartSlice {
  cart: { items: VegetableItem[]; isLoading: boolean };
  addToCart: (vegetable: VegetableItem  ) => void;
  removeFromCart: (vegetable: VegetableItem) => void;
  deleteFromCart: (vegetable: VegetableItem) => void;
  checkout: () => Promise<void>;
  getTotalPrice: () => number;
  clearCart: () => void;
  findItemInCart: (id: string) => VegetableItem | undefined;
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

