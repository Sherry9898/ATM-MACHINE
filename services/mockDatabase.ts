import { Transaction, UserAccount } from '../types';

const STORAGE_KEY = 'atm_user_session_v1';

const INITIAL_STATE: UserAccount = {
  pin: '1234',
  balance: 1000,
  transactions: []
};

// Simulate database delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const getAccount = async (): Promise<UserAccount> => {
  await delay(300); // Simulate network latency
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    return JSON.parse(stored);
  }
  return INITIAL_STATE;
};

export const updateAccount = async (account: UserAccount): Promise<void> => {
  await delay(300);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(account));
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

export const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
};