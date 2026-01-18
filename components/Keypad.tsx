import React from 'react';
import { KeypadKey } from '../types';

interface KeypadProps {
  onPress: (key: KeypadKey) => void;
}

const Keypad: React.FC<KeypadProps> = ({ onPress }) => {
  const keys: KeypadKey[] = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'Clear', '0', 'Enter'];
  
  const getBtnColor = (key: KeypadKey) => {
    if (key === 'Enter') return 'bg-green-600 hover:bg-green-500 border-green-800 text-white';
    if (key === 'Clear') return 'bg-yellow-600 hover:bg-yellow-500 border-yellow-800 text-white';
    if (key === 'Cancel') return 'bg-red-600 hover:bg-red-500 border-red-800 text-white';
    return 'bg-gray-300 hover:bg-gray-200 border-gray-400 text-gray-900';
  };

  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-inner border-t-4 border-gray-900 grid grid-cols-4 gap-4 w-full max-w-sm mx-auto transform rotate-x-12 perspective-1000">
      <div className="col-span-3 grid grid-cols-3 gap-3">
        {keys.map((key) => (
          <button
            key={key}
            onClick={() => onPress(key)}
            className={`
              ${getBtnColor(key)}
              font-bold text-xl h-14 rounded-md shadow-[0_4px_0_rgb(0,0,0,0.4)] 
              active:shadow-[0_2px_0_rgb(0,0,0,0.4)] active:translate-y-[2px] 
              transition-all duration-75 flex items-center justify-center
            `}
          >
            {key === 'Clear' ? 'CORR' : key}
          </button>
        ))}
      </div>
      <div className="col-span-1 flex flex-col gap-3">
         <button
            onClick={() => onPress('Cancel')}
            className={`
              bg-red-600 hover:bg-red-500 border-red-800 text-white
              font-bold text-sm h-14 rounded-md shadow-[0_4px_0_rgb(0,0,0,0.4)] 
              active:shadow-[0_2px_0_rgb(0,0,0,0.4)] active:translate-y-[2px] 
              transition-all duration-75 flex items-center justify-center
            `}
          >
            CANCEL
          </button>
          <button
            className={`
              bg-gray-400 border-gray-500 opacity-50 cursor-not-allowed
              font-bold text-sm h-14 rounded-md shadow-[0_4px_0_rgb(0,0,0,0.4)] 
              flex items-center justify-center
            `}
            disabled
          >
            
          </button>
           <button
            onClick={() => onPress('Enter')}
            className={`
              bg-green-600 hover:bg-green-500 border-green-800 text-white
              font-bold text-sm h-14 rounded-md shadow-[0_4px_0_rgb(0,0,0,0.4)] 
              active:shadow-[0_2px_0_rgb(0,0,0,0.4)] active:translate-y-[2px] 
              transition-all duration-75 flex items-center justify-center
            `}
          >
            ENTER
          </button>
      </div>
    </div>
  );
};

export default Keypad;