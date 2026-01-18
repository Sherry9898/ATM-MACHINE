import React, { useState, useEffect, useCallback } from 'react';
import { getAccount, updateAccount } from './services/mockDatabase';
import { ScreenType, UserAccount, Transaction, KeypadKey } from './types';
import Screen from './components/Screen';
import Keypad from './components/Keypad';
import Receipt from './components/Receipt';
import { nanoid } from 'nanoid';

const App: React.FC = () => {
  const [screen, setScreen] = useState<ScreenType>(ScreenType.AUTH);
  const [account, setAccount] = useState<UserAccount | null>(null);
  const [inputBuffer, setInputBuffer] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [lastTransaction, setLastTransaction] = useState<Transaction | null>(null);
  const [showReceipt, setShowReceipt] = useState<boolean>(false);

  // Initialize data
  useEffect(() => {
    const init = async () => {
      setLoading(true);
      try {
        const data = await getAccount();
        setAccount(data);
      } catch (err) {
        setError("System Offline");
      } finally {
        setLoading(false);
      }
    };
    init();
  }, []);

  const playBeep = () => {
    // Simple audio feedback simulation could go here
  };

  const handleKeypadPress = useCallback((key: KeypadKey) => {
    playBeep();
    if (error) {
        if (key === 'Cancel' || key === 'Clear') setError(null);
        return;
    }
    if (message) {
        if (key === 'Enter' || key === 'Clear') setMessage(null);
        return;
    }

    if (key === 'Clear') {
      setInputBuffer('');
      return;
    }

    if (key === 'Cancel') {
      if (screen === ScreenType.AUTH) {
        setInputBuffer('');
      } else {
        setScreen(ScreenType.MENU);
        setInputBuffer('');
      }
      return;
    }

    if (key === 'Enter') {
      handleEnterPress();
      return;
    }

    // Handle Numeric Input
    if (screen === ScreenType.AUTH) {
      if (inputBuffer.length < 4) setInputBuffer(prev => prev + key);
    } else if (screen === ScreenType.WITHDRAW || screen === ScreenType.DEPOSIT) {
      if (inputBuffer.length < 6) setInputBuffer(prev => prev + key);
    } else if (screen === ScreenType.CHANGE_PIN) {
        if (inputBuffer.length < 4) setInputBuffer(prev => prev + key);
    }
  }, [screen, inputBuffer, error, message]);

  const handleEnterPress = async () => {
    if (screen === ScreenType.AUTH) {
      if (inputBuffer === account?.pin) {
        setScreen(ScreenType.LOADING);
        setTimeout(() => {
          setScreen(ScreenType.MENU);
          setInputBuffer('');
        }, 800);
      } else {
        setError("INCORRECT PIN");
        setInputBuffer('');
      }
    } else if (screen === ScreenType.WITHDRAW) {
      if (inputBuffer) {
        const amount = parseInt(inputBuffer, 10);
        processWithdrawal(amount);
      }
    } else if (screen === ScreenType.DEPOSIT) {
        if (inputBuffer) {
            const amount = parseInt(inputBuffer, 10);
            processDeposit(amount);
        }
    } else if (screen === ScreenType.CHANGE_PIN) {
        if (inputBuffer.length === 4) {
            processPinChange(inputBuffer);
        } else {
            setError("PIN MUST BE 4 DIGITS");
        }
    }
  };

  const processWithdrawal = async (amount: number) => {
    if (!account) return;
    
    if (amount <= 0 || amount % 10 !== 0) {
        setError("INVALID AMOUNT. MULTIPLES OF 10 ONLY.");
        setInputBuffer('');
        return;
    }

    if (account.balance < amount) {
      setError("INSUFFICIENT FUNDS");
      setInputBuffer('');
      return;
    }

    setScreen(ScreenType.LOADING);
    
    const newTransaction: Transaction = {
      id: nanoid(),
      type: 'WITHDRAWAL',
      amount,
      date: new Date().toISOString(),
      balanceAfter: account.balance - amount
    };

    const updatedAccount = {
      ...account,
      balance: account.balance - amount,
      transactions: [...account.transactions, newTransaction]
    };

    await updateAccount(updatedAccount);
    setAccount(updatedAccount);
    setLastTransaction(newTransaction);
    
    setScreen(ScreenType.MENU); // Or receipt screen
    setInputBuffer('');
    setShowReceipt(true);
  };

  const processDeposit = async (amount: number) => {
      if (!account) return;
      if (amount <= 0) {
          setError("INVALID AMOUNT");
          return;
      }

      setScreen(ScreenType.LOADING);

      const newTransaction: Transaction = {
        id: nanoid(),
        type: 'DEPOSIT',
        amount,
        date: new Date().toISOString(),
        balanceAfter: account.balance + amount
      };
  
      const updatedAccount = {
        ...account,
        balance: account.balance + amount,
        transactions: [...account.transactions, newTransaction]
      };
  
      await updateAccount(updatedAccount);
      setAccount(updatedAccount);
      setLastTransaction(newTransaction);
      
      setScreen(ScreenType.MENU);
      setInputBuffer('');
      setShowReceipt(true);
  };

  const processPinChange = async (newPin: string) => {
      if(!account) return;
      setScreen(ScreenType.LOADING);
      const updatedAccount = { ...account, pin: newPin };
      await updateAccount(updatedAccount);
      setAccount(updatedAccount);
      setScreen(ScreenType.MENU);
      setInputBuffer('');
      setMessage("PIN CHANGED SUCCESSFULLY");
  }

  const handleOptionSelect = (action: string) => {
    if (loading) return;
    setError(null);
    setMessage(null);

    switch (action) {
      case 'logout':
        setScreen(ScreenType.AUTH);
        setInputBuffer('');
        break;
      case 'back':
        setScreen(ScreenType.MENU);
        setInputBuffer('');
        break;
      case 'view_balance':
        setScreen(ScreenType.BALANCE);
        break;
      case 'view_withdraw':
        setScreen(ScreenType.WITHDRAW);
        setInputBuffer('');
        break;
      case 'view_deposit':
        setScreen(ScreenType.DEPOSIT);
        setInputBuffer('');
        break;
      case 'view_history':
        setScreen(ScreenType.HISTORY);
        break;
      case 'view_changepin':
        setScreen(ScreenType.CHANGE_PIN);
        setInputBuffer('');
        break;
      case 'withdraw_20':
        processWithdrawal(20);
        break;
      case 'withdraw_50':
        processWithdrawal(50);
        break;
      case 'withdraw_100':
        processWithdrawal(100);
        break;
      case 'withdraw_200':
        processWithdrawal(200);
        break;
      case 'confirm_deposit':
        handleEnterPress();
        break;
      default:
        break;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black flex items-center justify-center p-4">
      {/* ATM MACHINE CHASSIS */}
      <div className="bg-gradient-to-b from-gray-700 to-gray-800 p-8 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.7)] border-t border-gray-600 w-full max-w-2xl relative overflow-hidden">
        
        {/* Top Branding Area */}
        <div className="flex justify-between items-center mb-8 border-b border-gray-600 pb-4">
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-teal-500 rounded-sm skew-x-[-10deg]"></div>
                <h1 className="text-2xl font-bold text-gray-200 tracking-tighter" style={{fontFamily: 'Inter'}}>REACT<span className="text-teal-500">BANK</span></h1>
            </div>
            <div className="w-32 h-2 bg-black rounded-full overflow-hidden">
                <div className="w-full h-full bg-teal-500 animate-pulse opacity-50"></div>
            </div>
        </div>

        {/* Screen Bezel */}
        <div className="bg-gray-900 p-6 rounded-xl shadow-[inset_0_0_20px_rgba(0,0,0,1)] border-b-4 border-gray-950 mb-8 relative">
            <div className="aspect-[4/3] w-full bg-black rounded-lg overflow-hidden border-4 border-gray-800 relative shadow-[0_0_15px_rgba(0,255,255,0.1)]">
                <Screen 
                    screenType={loading ? ScreenType.LOADING : screen}
                    inputBuffer={inputBuffer}
                    account={account}
                    error={error}
                    message={message}
                    onSelectOption={handleOptionSelect}
                />
            </div>
            {/* Card Reader Slot Visual */}
            <div className="absolute -right-4 top-1/2 transform translate-x-full -translate-y-1/2 w-8 h-32 bg-gray-800 rounded-r-lg border-l-4 border-black flex items-center justify-center">
                <div className="w-1 h-20 bg-black rounded-full"></div>
                <div className="absolute w-2 h-2 bg-green-500 rounded-full top-2 animate-pulse"></div>
            </div>
        </div>

        {/* Controls Area */}
        <div className="flex justify-center items-start gap-8">
            <Keypad onPress={handleKeypadPress} />
        </div>

        {/* Receipt Slot */}
        <div className="absolute top-0 right-12 w-32 h-2 bg-black rounded-b-lg overflow-visible z-40">
             {showReceipt && lastTransaction && account && (
                <Receipt 
                    transaction={lastTransaction} 
                    account={account} 
                    onClose={() => setShowReceipt(false)} 
                />
             )}
        </div>

        {/* Bottom Decorative Footer */}
        <div className="mt-8 text-center border-t border-gray-600 pt-4">
            <p className="text-gray-500 text-xs font-mono">SECURE TRANSACTION TERMINAL • 24/7 SERVICE</p>
        </div>
      </div>
    </div>
  );
};

export default App;