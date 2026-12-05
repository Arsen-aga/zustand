export const INITIAL_ORDERS = [
  {
    id: 'ord-1001',
    date: '2026-11-25T10:14:00.000Z',
    items: { tomatoes: 3, cucumbers: 2, potatoes: 5, carrots: 0 },
    total: 3 * 120 + 2 * 90 + 5 * 45,
  },
  {
    id: 'ord-1002',
    date: '2026-11-28T18:42:00.000Z',
    items: { tomatoes: 1, cucumbers: 0, potatoes: 0, carrots: 4 },
    total: 120 + 4 * 35,
  },
  {
    id: 'ord-1003',
    date: '2026-12-01T08:05:00.000Z',
    items: { tomatoes: 0, cucumbers: 6, potatoes: 2, carrots: 1 },
    total: 6 * 90 + 2 * 45 + 35,
  },
];