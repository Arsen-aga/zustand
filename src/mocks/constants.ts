import type { Vegetable } from '../types/types';

export const VEGETABLES: Vegetable[] = ['tomatoes', 'cucumbers', 'potatoes', 'carrots'];

export const VEGETABLE_LABELS: Record<Vegetable, string> = {
  tomatoes: 'Помидоры',
  cucumbers: 'Огурцы',
  potatoes: 'Картофель',
  carrots: 'Морковь',
};

export const PRICES: Record<Vegetable, number> = {
  tomatoes: 120,
  cucumbers: 90,
  potatoes: 45,
  carrots: 35,
};

export const EMPTY_ITEMS: Record<Vegetable, number> = {
  tomatoes: 0,
  cucumbers: 0,
  potatoes: 0,
  carrots: 0,
};