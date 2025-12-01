import { MoneyList, ShoppingList, Reminder, UserSession, Transaction, ShoppingItem, AdConfig } from '../types';

// Keys
const USER_KEY = 'dm_user';
const LAST_PHONE_KEY = 'dm_last_phone'; // New key for admin visibility
const MONEY_KEY = 'dm_money_lists';
const SHOPPING_KEY = 'dm_shopping_lists';
const REMINDER_KEY = 'dm_reminders';
const AD_KEY = 'dm_ad_config';

// Helper to simulate network delay optionally
const delay = () => new Promise(resolve => setTimeout(resolve, 50));

export const storageService = {
  // Auth
  login: async (phoneNumber: string): Promise<UserSession> => {
    const session = { phoneNumber, isLoggedIn: true };
    localStorage.setItem(USER_KEY, JSON.stringify(session));
    localStorage.setItem(LAST_PHONE_KEY, phoneNumber); // Persist for admin
    return session;
  },
  getSession: (): UserSession | null => {
    const data = localStorage.getItem(USER_KEY);
    return data ? JSON.parse(data) : null;
  },
  getLastPhone: (): string | null => {
    return localStorage.getItem(LAST_PHONE_KEY);
  },
  logout: () => {
    localStorage.removeItem(USER_KEY);
    // We do NOT remove LAST_PHONE_KEY so admin can see it
  },

  // Money
  getMoneyLists: async (): Promise<MoneyList[]> => {
    await delay();
    const data = localStorage.getItem(MONEY_KEY);
    return data ? JSON.parse(data) : [];
  },
  saveMoneyList: async (list: MoneyList) => {
    const lists = await storageService.getMoneyLists();
    const existingIndex = lists.findIndex(l => l.id === list.id);
    if (existingIndex >= 0) {
      lists[existingIndex] = list;
    } else {
      lists.push(list);
    }
    localStorage.setItem(MONEY_KEY, JSON.stringify(lists));
  },
  deleteMoneyList: async (id: string) => {
    const lists = await storageService.getMoneyLists();
    const newLists = lists.filter(l => l.id !== id);
    localStorage.setItem(MONEY_KEY, JSON.stringify(newLists));
  },

  // Shopping
  getShoppingLists: async (): Promise<ShoppingList[]> => {
    await delay();
    const data = localStorage.getItem(SHOPPING_KEY);
    return data ? JSON.parse(data) : [];
  },
  saveShoppingList: async (list: ShoppingList) => {
    const lists = await storageService.getShoppingLists();
    const existingIndex = lists.findIndex(l => l.id === list.id);
    if (existingIndex >= 0) {
      lists[existingIndex] = list;
    } else {
      lists.push(list);
    }
    localStorage.setItem(SHOPPING_KEY, JSON.stringify(lists));
  },
  deleteShoppingList: async (id: string) => {
    const lists = await storageService.getShoppingLists();
    const newLists = lists.filter(l => l.id !== id);
    localStorage.setItem(SHOPPING_KEY, JSON.stringify(newLists));
  },

  // Reminders
  getReminders: async (): Promise<Reminder[]> => {
    const data = localStorage.getItem(REMINDER_KEY);
    return data ? JSON.parse(data) : [];
  },
  saveReminder: async (reminder: Reminder) => {
    const list = await storageService.getReminders();
    const existingIndex = list.findIndex(r => r.id === reminder.id);
    if (existingIndex >= 0) {
      list[existingIndex] = reminder;
    } else {
      list.push(reminder);
    }
    localStorage.setItem(REMINDER_KEY, JSON.stringify(list));
  },
  deleteReminder: async (id: string) => {
    const list = await storageService.getReminders();
    const newList = list.filter(r => r.id !== id);
    localStorage.setItem(REMINDER_KEY, JSON.stringify(newList));
  },

  // Admin / Ads
  getAdConfig: (): AdConfig => {
    const data = localStorage.getItem(AD_KEY);
    return data ? JSON.parse(data) : {
        title: 'Sponsored',
        message: 'Upgrade to Premium for Cloud Sync!',
        footer: 'Contact Admin for advertisement slots.'
    };
  },
  saveAdConfig: (config: AdConfig) => {
    localStorage.setItem(AD_KEY, JSON.stringify(config));
  }
};