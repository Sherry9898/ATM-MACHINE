import React from 'react';
import { Transaction, UserAccount } from '../types';
import { formatCurrency, formatDate } from '../services/mockDatabase';

interface ReceiptProps {
  transaction: Transaction | null;
  account: UserAccount;
  onClose: () => void;
}

const Receipt: React.FC<ReceiptProps> = ({ transaction, account, onClose }) => {
  if (!transaction) return null;

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white text-gray-900 font-mono text-sm p-6 w-72 shadow-2xl relative transform transition-all animate-slide-up-fade origin-top paper-tear">
        <div className="text-center border-b-2 border-dashed border-gray-300 pb-4 mb-4">
          <h2 className="text-xl font-bold uppercase tracking-wider">React Bank</h2>
          <p className="text-xs text-gray-500">ATM #8080 • TERMINAL 1</p>
          <p className="text-xs text-gray-500">{formatDate(transaction.date)}</p>
        </div>

        <div className="space-y-2 mb-6">
          <div className="flex justify-between">
            <span>TRANS TYPE:</span>
            <span className="font-bold">{transaction.type}</span>
          </div>
          <div className="flex justify-between">
            <span>TRANS ID:</span>
            <span>#{transaction.id.slice(-6)}</span>
          </div>
          <div className="flex justify-between text-lg font-bold border-t border-b border-gray-200 py-2 my-2">
            <span>AMOUNT:</span>
            <span>{formatCurrency(transaction.amount)}</span>
          </div>
          <div className="flex justify-between pt-2">
            <span>AVAIL BAL:</span>
            <span>{formatCurrency(transaction.balanceAfter)}</span>
          </div>
        </div>

        <div className="text-center text-xs text-gray-500 mt-6 pt-4 border-t-2 border-dashed border-gray-300">
          <p>THANK YOU FOR BANKING WITH US</p>
          <p>PLEASE RETAIN FOR YOUR RECORDS</p>
        </div>

        {/* Paper tear visual effect at bottom */}
        <div 
            className="absolute bottom-0 left-0 right-0 h-4 bg-white"
            style={{
                clipPath: 'polygon(0% 0%, 5% 100%, 10% 0%, 15% 100%, 20% 0%, 25% 100%, 30% 0%, 35% 100%, 40% 0%, 45% 100%, 50% 0%, 55% 100%, 60% 0%, 65% 100%, 70% 0%, 75% 100%, 80% 0%, 85% 100%, 90% 0%, 95% 100%, 100% 0%)',
                transform: 'translateY(98%)'
            }}
        />

        <button 
          onClick={onClose}
          className="mt-8 w-full bg-gray-900 text-white py-2 px-4 rounded hover:bg-gray-800 transition-colors uppercase font-sans font-bold text-xs tracking-widest"
        >
          Take Receipt
        </button>
      </div>
    </div>
  );
};

export default Receipt;