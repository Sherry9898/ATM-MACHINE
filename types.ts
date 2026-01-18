export enum ScreenType {
  AUTH = 'AUTH',
  MENU = 'MENU',
  BALANCE = 'BALANCE',
  WITHDRAW = 'WITHDRAW',
  DEPOSIT = 'DEPOSIT',
  CHANGE_PIN = 'CHANGE_PIN',
  HISTORY = 'HISTORY',
  RECEIPT = 'RECEIPT',
  LOADING = 'LOADING',
  ERROR = 'ERROR'
}

export interface Transaction {
  id: string;
  type: 'WITHDRAWAL' | 'DEPOSIT';
  amount: number;
  date: string;
  balanceAfter: number;
}

export interface UserAccount {
  pin: string;
  balance: number;
  transactions: Transaction[];
}

export type KeypadKey = '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | 'C' | 'Enter' | 'Cancel' | 'Clear';