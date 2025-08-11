import React from 'react';

// Define the interface for the component's props
interface CounterProps {
  count: number;
  onIncrement: () => void;
  onDecrement: () => void;
  onAdd: () => void;
}

const Counter: React.FC<CounterProps> = ({ count, onIncrement, onDecrement, onAdd }) => {
  return (
    <div className="bg-white p-4 sm:p-6 rounded-lg shadow-md transition-shadow hover:shadow-lg">
      <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-center text-gray-800 select-none">
        Counter & List App
      </h2>
      
      <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 mb-4 transition-all duration-200 hover:border-gray-300">
        <h3 className="text-base sm:text-lg font-medium mb-4 text-gray-700 select-none">Counter</h3>
        <div className="flex justify-center items-center space-x-6 sm:space-x-12 mb-6">
          <button
            onClick={onDecrement}
            disabled={count === 0}
            className="w-14 h-14 sm:w-16 sm:h-16 text-2xl sm:text-3xl font-bold text-gray-700 bg-gray-200 
                     rounded-lg hover:bg-gray-300 active:bg-gray-400 transform active:scale-95
                     transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed
                     disabled:hover:bg-gray-200 disabled:active:scale-100 focus:outline-none
                     focus:ring-2 focus:ring-gray-400 focus:ring-opacity-50"
            aria-label="Decrement counter"
          >
            -
          </button>
          <div className="w-20 sm:w-24 text-center select-none">
            <span className="text-4xl sm:text-5xl font-bold text-gray-800 transition-all duration-200">
              {count}
            </span>
          </div>
          <button
            onClick={onIncrement}
            className="w-14 h-14 sm:w-16 sm:h-16 text-2xl sm:text-3xl font-bold text-gray-700 bg-gray-200 
                     rounded-lg hover:bg-gray-300 active:bg-gray-400 transform active:scale-95
                     transition-all duration-150 focus:outline-none focus:ring-2 
                     focus:ring-gray-400 focus:ring-opacity-50"
            aria-label="Increment counter"
          >
            +
          </button>
        </div>
        <button
          onClick={onAdd}
          disabled={count === 0}
          className="w-full py-2.5 sm:py-3 px-4 text-white font-semibold bg-blue-500 
                   rounded-lg hover:bg-blue-600 active:bg-blue-700 transform active:scale-98
                   transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed
                   disabled:hover:bg-blue-500 disabled:active:scale-100 focus:outline-none
                   focus:ring-2 focus:ring-blue-400 focus:ring-opacity-50"
          aria-label="Add number to list"
        >
          Add to List
        </button>
      </div>
    </div>
  );
};

export default Counter;