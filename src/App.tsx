import React, { useState, useEffect } from 'react';
import Counter from './components/Counter';
import ListView from './components/ListView';
import './App.css';

function App() {
  const [count, setCount] = useState(0);
  const [numbers, setNumbers] = useState<number[]>(() => {
    const savedNumbers = localStorage.getItem('numbers');
    return savedNumbers ? JSON.parse(savedNumbers) : [];
  });
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  useEffect(() => {
    localStorage.setItem('numbers', JSON.stringify(numbers));
  }, [numbers]);

  const handleIncrement = () => setCount(prev => prev + 1);
  
  const handleDecrement = () => setCount(prev => (prev > 0 ? prev - 1 : 0));
  
  const handleAdd = () => {
    if (count > 0 && !numbers.includes(count)) {
      setNumbers(prev => [...prev, count]);
      setCount(0);
    }
  };

  const handleRemove = (numberToRemove: number) => {
    setNumbers(prevNumbers => prevNumbers.filter(num => num !== numberToRemove));
  };

  const handleToggleSort = () => {
    setSortOrder(prev => {
      const newSortOrder = prev === 'asc' ? 'desc' : 'asc';
      setNumbers(prevNumbers => [...prevNumbers].sort((a, b) => 
        newSortOrder === 'asc' ? a - b : b - a
      ));
      return newSortOrder;
    });
  };

  const handleReset = () => {
    setNumbers([]);
    setCount(0);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-md mx-auto">
        <Counter
          count={count}
          onIncrement={handleIncrement}
          onDecrement={handleDecrement}
          onAdd={handleAdd}
        />
        <ListView
          numbers={numbers}
          sortOrder={sortOrder}
          onToggleSort={handleToggleSort}
          onReset={handleReset}
          onRemove={handleRemove}
        />
      </div>
    </div>
  );
}

export default App;