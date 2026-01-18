import React from 'react';
import { KeypadKey, ScreenType, Transaction, UserAccount } from '../types';
import { formatCurrency, formatDate } from '../services/mockDatabase';
import { ArrowLeft, LogOut, Banknote, History, Lock, Wallet } from 'lucide-react';

interface ScreenProps {
  screenType: ScreenType;
  inputBuffer: string;
  account: UserAccount | null;
  error: string | null;
  message: string | null;
  onSelectOption: (option: string) => void;
}

const Screen: React.FC<ScreenProps> = ({ 
  screenType, 
  inputBuffer, 
  account, 
  error, 
  message,
  onSelectOption 
}) => {

  const renderHeader = (title: string) => (
    <div className="flex items-center justify-between border-b border-teal-800 pb-2 mb-4">
      <h1 className="text-xl font-bold text-teal-400 uppercase tracking-widest">{title}</h1>
      <div className="text-xs text-teal-600 font-mono animate-pulse">{new Date().toLocaleTimeString()}</div>
    </div>
  );

  const renderSideButtons = (leftOptions: {label: string, action: string}[], rightOptions: {label: string, action: string}[]) => (
    <div className="flex-1 flex justify-between items-end pb-2">
      <div className="flex flex-col gap-6 items-start">
        {leftOptions.map((opt, idx) => (
          <button 
            key={idx} 
            onClick={() => onSelectOption(opt.action)}
            className="flex items-center gap-2 text-teal-100 hover:text-white group transition-all"
          >
            <span className="bg-teal-700 text-teal-950 w-6 h-6 flex items-center justify-center rounded-sm font-bold text-xs group-hover:bg-teal-400">&lt;</span>
            <span className="bg-teal-900/50 px-3 py-1 rounded border border-teal-800 group-hover:border-teal-500">{opt.label}</span>
          </button>
        ))}
      </div>
      <div className="flex flex-col gap-6 items-end">
        {rightOptions.map((opt, idx) => (
          <button 
            key={idx} 
            onClick={() => onSelectOption(opt.action)}
            className="flex items-center gap-2 text-teal-100 hover:text-white group transition-all"
          >
            <span className="bg-teal-900/50 px-3 py-1 rounded border border-teal-800 group-hover:border-teal-500 text-right">{opt.label}</span>
            <span className="bg-teal-700 text-teal-950 w-6 h-6 flex items-center justify-center rounded-sm font-bold text-xs group-hover:bg-teal-400">&gt;</span>
          </button>
        ))}
      </div>
    </div>
  );

  const renderError = () => (
    error ? (
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3/4 bg-red-900/90 border border-red-500 p-4 rounded text-center shadow-lg z-20">
        <p className="text-red-200 font-bold text-lg mb-2">ERROR</p>
        <p className="text-white">{error}</p>
        <p className="text-xs text-red-300 mt-2 animate-pulse">PRESS CANCEL TO DISMISS</p>
      </div>
    ) : null
  );

  const renderMessage = () => (
    message ? (
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3/4 bg-teal-900/90 border border-teal-500 p-4 rounded text-center shadow-lg z-20">
        <p className="text-teal-200 font-bold text-lg mb-2">SUCCESS</p>
        <p className="text-white">{message}</p>
      </div>
    ) : null
  );

  const renderContent = () => {
    switch (screenType) {
      case ScreenType.LOADING:
        return (
          <div className="flex flex-col items-center justify-center h-full space-y-4">
            <div className="w-16 h-16 border-4 border-teal-900 border-t-teal-400 rounded-full animate-spin"></div>
            <p className="text-teal-400 animate-pulse tracking-widest">PROCESSING TRANSACTION...</p>
          </div>
        );

      case ScreenType.AUTH:
        return (
          <div className="flex flex-col items-center justify-center h-full">
            <div className="mb-8 p-4 border-2 border-teal-800 rounded-full bg-teal-900/20">
              <Lock className="w-12 h-12 text-teal-400" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-6 tracking-wider">ENTER PIN</h2>
            <div className="flex gap-4 mb-8">
              {[0, 1, 2, 3].map((i) => (
                <div 
                  key={i} 
                  className={`w-4 h-4 rounded-full border-2 border-teal-500 ${i < inputBuffer.length ? 'bg-teal-400 shadow-[0_0_10px_#2dd4bf]' : 'bg-transparent'}`}
                />
              ))}
            </div>
            <p className="text-teal-600 text-sm">Please enter your 4-digit security code</p>
          </div>
        );

      case ScreenType.MENU:
        return (
          <div className="flex flex-col h-full">
            {renderHeader(`Welcome, User`)}
            <div className="flex-1 flex items-center justify-center mb-4">
              <div className="text-center text-teal-800/30">
                <Banknote size={120} />
              </div>
            </div>
            {renderSideButtons(
              [
                { label: 'BALANCE', action: 'view_balance' },
                { label: 'DEPOSIT', action: 'view_deposit' }
              ],
              [
                { label: 'WITHDRAW', action: 'view_withdraw' },
                { label: 'HISTORY', action: 'view_history' },
                { label: 'CHANGE PIN', action: 'view_changepin' },
                { label: 'EXIT', action: 'logout' }
              ]
            )}
          </div>
        );

      case ScreenType.BALANCE:
        return (
          <div className="flex flex-col h-full">
            {renderHeader('Account Balance')}
            <div className="flex-1 flex flex-col items-center justify-center gap-2">
              <p className="text-teal-600 uppercase text-sm tracking-wider">Current Balance</p>
              <p className="text-4xl font-bold text-white shadow-teal-glow">{account ? formatCurrency(account.balance) : '---'}</p>
            </div>
            {renderSideButtons(
              [{ label: 'BACK', action: 'back' }],
              [{ label: 'EXIT', action: 'logout' }]
            )}
          </div>
        );

      case ScreenType.WITHDRAW:
        return (
          <div className="flex flex-col h-full">
            {renderHeader('Withdrawal')}
            {inputBuffer ? (
               <div className="flex-1 flex flex-col items-center justify-center">
                 <p className="text-teal-500 mb-2">CUSTOM AMOUNT</p>
                 <p className="text-4xl text-white font-mono border-b-2 border-teal-500 px-4 py-2">
                   ${inputBuffer}
                 </p>
                 <p className="text-xs text-teal-600 mt-4">Press ENTER to confirm</p>
               </div>
            ) : (
              <div className="flex-1 flex items-center justify-center">
                 <p className="text-teal-700/50 text-center px-12">Select an amount or type a custom amount using keypad</p>
              </div>
            )}
            {renderSideButtons(
              [
                { label: '$20', action: 'withdraw_20' },
                { label: '$50', action: 'withdraw_50' },
                { label: 'BACK', action: 'back' }
              ],
              [
                { label: '$100', action: 'withdraw_100' },
                { label: '$200', action: 'withdraw_200' },
                { label: 'EXIT', action: 'logout' }
              ]
            )}
          </div>
        );

      case ScreenType.DEPOSIT:
        return (
          <div className="flex flex-col h-full">
            {renderHeader('Deposit')}
            <div className="flex-1 flex flex-col items-center justify-center">
              <p className="text-teal-500 mb-4">ENTER AMOUNT</p>
              <div className="flex items-center text-4xl text-white font-mono border-b-2 border-teal-500 px-4 py-2">
                <span className="text-teal-700 mr-2">$</span>
                <span>{inputBuffer || '0'}</span>
                <span className="animate-pulse text-teal-400">|</span>
              </div>
              <p className="text-xs text-teal-600 mt-8">Max deposit: $5,000.00</p>
            </div>
            {renderSideButtons(
              [{ label: 'BACK', action: 'back' }],
              [{ label: 'CONFIRM', action: 'confirm_deposit' }]
            )}
          </div>
        );

      case ScreenType.HISTORY:
        return (
          <div className="flex flex-col h-full">
            {renderHeader('Transaction History')}
            <div className="flex-1 overflow-auto bg-black/20 rounded border border-teal-900/50 p-2 mb-2 font-mono text-sm">
              <table className="w-full text-left">
                <thead className="text-teal-600 border-b border-teal-900">
                  <tr>
                    <th className="pb-2">DATE</th>
                    <th className="pb-2">TYPE</th>
                    <th className="pb-2 text-right">AMT</th>
                  </tr>
                </thead>
                <tbody className="text-teal-100">
                  {account?.transactions.slice().reverse().map((tx) => (
                    <tr key={tx.id} className="border-b border-teal-900/30 hover:bg-teal-900/20">
                      <td className="py-2 text-xs opacity-70">{new Date(tx.date).toLocaleDateString()}</td>
                      <td className="py-2">{tx.type.substring(0, 4)}</td>
                      <td className={`py-2 text-right ${tx.type === 'DEPOSIT' ? 'text-green-400' : 'text-red-400'}`}>
                        {tx.type === 'DEPOSIT' ? '+' : '-'}{formatCurrency(tx.amount)}
                      </td>
                    </tr>
                  ))}
                  {(!account?.transactions || account.transactions.length === 0) && (
                    <tr>
                      <td colSpan={3} className="py-8 text-center text-teal-800">NO TRANSACTIONS FOUND</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            {renderSideButtons(
              [{ label: 'BACK', action: 'back' }],
              [{ label: 'PRINT', action: 'print_statement' }] // Placeholder logic
            )}
          </div>
        );

        case ScreenType.CHANGE_PIN:
          return (
            <div className="flex flex-col h-full">
              {renderHeader('Change PIN')}
              <div className="flex-1 flex flex-col items-center justify-center">
                <p className="text-teal-500 mb-2">ENTER NEW 4-DIGIT PIN</p>
                <div className="flex gap-4 mb-8">
                  {[0, 1, 2, 3].map((i) => (
                    <div 
                      key={i} 
                      className={`w-4 h-4 border-2 border-teal-500 ${i < inputBuffer.length ? 'bg-teal-400' : 'bg-transparent'}`}
                    />
                  ))}
                </div>
              </div>
              {renderSideButtons(
                [{ label: 'BACK', action: 'back' }],
                []
              )}
            </div>
          );

      default:
        return <div className="text-white">Screen not implemented</div>;
    }
  };

  return (
    <div className="relative w-full h-full bg-gray-900 overflow-hidden font-mono-screen p-6 select-none">
      {/* Screen Effects */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-10 bg-[length:100%_2px,3px_100%] pointer-events-none"></div>
      <div className="absolute inset-0 bg-teal-900/5 z-0 animate-pulse pointer-events-none"></div>
      
      {/* Main Content Area */}
      <div className="relative z-10 h-full flex flex-col">
        {renderError()}
        {renderMessage()}
        {renderContent()}
      </div>
    </div>
  );
};

export default Screen;