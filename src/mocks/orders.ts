export const INITIAL_ORDERS = [
  {
    id: 'ord-1001',
    date: '2026-11-25T10:14:00.000Z',
    items: [
      { id: 'tom-1001', name: 'помидоры', quantity: 3, price: 120 },
      { id: 'cuc-1001', name: 'огурцы', quantity: 2, price: 90 },
      { id: 'pot-1001', name: 'картофель', quantity: 5, price: 45 },
    ],
    total: 3 * 120 + 2 * 90 + 5 * 45,
  },
  {
    id: 'ord-1002',
    date: '2026-11-28T18:42:00.000Z',
    items: [
      { id: 'tom-1002', name: 'помидоры', quantity: 1, price: 120 },
      { id: 'car-1002', name: 'морковь', quantity: 4, price: 35 },
    ],
    total: 120 + 4 * 35,
  },
  {
    id: 'ord-1003',
    date: '2026-12-01T08:05:00.000Z',
    items: [
      { id: 'cuc-1003', name: 'огурцы', quantity: 6, price: 90 },
      { id: 'pot-1003', name: 'картофель', quantity: 2, price: 45 },
      { id: 'car-1003', name: 'морковь', quantity: 1, price: 35 },
    ],
    total: 6 * 90 + 2 * 45 + 35,
  },
];