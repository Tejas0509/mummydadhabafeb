
export interface Meal {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: 'Breakfast' | 'Lunch' | 'Dinner' | 'Quick Bites';
  tags: string[];
}

export interface CartItem extends Meal {
  quantity: number;
}

export interface UserProfile {
  name: string;
  role: string;
  office: string;
  avatar: string;
}

export type AppView = 'Home' | 'Subscription' | 'Orders' | 'Profile' | 'Track' | 'Onboarding';
