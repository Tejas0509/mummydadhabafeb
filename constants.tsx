
import { Meal } from './types';

export const MOCK_MEALS: Meal[] = [
  {
    id: 'thali-1',
    name: 'Standard Office Thali',
    description: '3 Soft Phulkas, Dal Tadka, Seasonal Sabzi, Rice, Salad & Curd',
    price: 250,
    originalPrice: 299,
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=800&auto=format&fit=crop',
    category: 'Lunch',
    tags: ['Best Seller', 'Balanced']
  },
  {
    id: 'poha-1',
    name: 'Indori Poha',
    description: 'Fresh yellow poha with sprouts and lemon.',
    price: 70,
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?q=80&w=800&auto=format&fit=crop',
    category: 'Breakfast',
    tags: ['Light', 'Quick']
  },
  {
    id: 'upma-1',
    name: 'Vegetable Upma',
    description: 'Warm semolina with garden fresh vegetables.',
    price: 60,
    image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?q=80&w=800&auto=format&fit=crop',
    category: 'Breakfast',
    tags: ['Healthy']
  },
  {
    id: 'dinner-1',
    name: 'Light Dinner Thali',
    description: 'Soft phulkas, Moong Dal, Stir-fry veggies.',
    price: 200,
    image: 'https://images.unsplash.com/photo-1626777553732-48995abb748e?q=80&w=800&auto=format&fit=crop',
    category: 'Dinner',
    tags: ['Low Oil']
  }
];

export const APP_THEME = {
  primary: '#B91C1C',
  secondary: '#92400E',
  accent: '#F59E0B',
  green: '#064E3B'
};
