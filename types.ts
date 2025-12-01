export type ViewState = 
  | 'LOGIN' 
  | 'HOME' 
  | 'MONEY_HOME' 
  | 'MONEY_DETAIL' 
  | 'MONEY_SUMMARY'
  | 'REMINDERS' 
  | 'SHOPPING_HOME' 
  | 'SHOPPING_DETAIL' 
  | 'SHOPPING_SUMMARY'
  | 'ABOUT'
  | 'PRIVACY'
  | 'ADMIN';

// Money Management Types
export interface Transaction {
  id: string;
  type: 'EXPENSE' | 'INCOME';
  amount: number;
  itemName: string;
  date: string;
}

export interface MoneyList {
  id: string;
  name: string;
  totalMoney: number; // The initial budget set by user
  transactions: Transaction[];
  createdAt: string;
}

// Shopping List Types
export interface ShoppingItem {
  id: string;
  name: string;
  quantity: string; // "2 kg", "5 packets"
  price?: number;
  isPurchased: boolean;
}

export interface ShoppingList {
  id: string;
  name: string;
  items: ShoppingItem[];
  createdAt: string;
}

// Reminder Types
export interface Reminder {
  id: string;
  title: string;
  time: string;
  isActive: boolean;
  days: string[]; // e.g., ['Mon', 'Tue']
}

export interface UserSession {
  phoneNumber: string;
  isLoggedIn: boolean;
}

export interface AdConfig {
  title: string;
  message: string;
  footer: string;
}