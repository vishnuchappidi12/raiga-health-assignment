import React from 'react';

// Define the interface for the component's props
interface ListViewProps {
    numbers: number[];
    sortOrder: 'asc' | 'desc';
    onToggleSort: () => void;
    onReset: () => void;
    onRemove: (numberToRemove: number) => void;
}

const ListView: React.FC<ListViewProps> = ({ numbers, sortOrder, onToggleSort, onReset, onRemove }) => {
    const getHighestAndLowest = () => {
        if (numbers.length === 0) return { highest: null, lowest: null };
        return {
            highest: Math.max(...numbers),
            lowest: Math.min(...numbers)
        };
    };

    const { highest, lowest } = getHighestAndLowest();

    return (
        <div className="bg-white p-4 sm:p-6 rounded-lg shadow-md mt-4 transition-shadow hover:shadow-lg">
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 transition-all duration-200 hover:border-gray-300">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-3 sm:gap-0">
                    <h3 className="text-lg font-medium text-gray-700 select-none">Numbers List</h3>
                    <div className="flex space-x-3 w-full sm:w-auto">
                        <button
                            onClick={onReset}
                            disabled={numbers.length === 0}
                            className="flex-1 sm:flex-none px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 
                                     rounded-lg hover:bg-gray-300 active:bg-gray-400 transform active:scale-95
                                     transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed
                                     disabled:hover:bg-gray-200 disabled:active:scale-100 focus:outline-none
                                     focus:ring-2 focus:ring-gray-400 focus:ring-opacity-50"
                            aria-label="Reset list"
                        >
                            Reset
                        </button>
                        <button
                            onClick={onToggleSort}
                            disabled={numbers.length < 2}
                            className="flex-1 sm:flex-none px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 
                                     rounded-lg hover:bg-gray-300 active:bg-gray-400 transform active:scale-95
                                     transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed
                                     disabled:hover:bg-gray-200 disabled:active:scale-100 focus:outline-none
                                     focus:ring-2 focus:ring-gray-400 focus:ring-opacity-50"
                            aria-label={`Sort ${sortOrder === 'asc' ? 'ascending' : 'descending'}`}
                        >
                            Sort {sortOrder === 'asc' ? '↑' : '↓'}
                        </button>
                    </div>
                </div>

                {numbers.length > 0 ? (
                    <>
                        <ul className="space-y-2">
                            {numbers.map((number, index) => (
                                <li
                                    key={index}
                                    className={`flex justify-between items-center px-4 py-3 bg-white rounded-lg 
                                              border transition-all duration-200 hover:border-gray-300
                                              ${number === highest ? 'border-green-300 bg-green-50' : 
                                                number === lowest ? 'border-red-300 bg-red-50' : 
                                                'border-gray-200'}`}
                                >
                                    <span className="font-medium text-base sm:text-lg select-none">
                                        {number}
                                    </span>
                                    <button
                                        onClick={() => onRemove(number)}
                                        className="text-gray-400 hover:text-red-500 font-bold text-xl
                                                 transition-colors duration-200 focus:outline-none w-8 h-8
                                                 rounded-full hover:bg-red-100 flex items-center justify-center"
                                        aria-label={`Remove number ${number}`}
                                    >
                                        ×
                                    </button>
                                </li>
                            ))}
                        </ul>
                        <div className="mt-4 text-sm text-gray-600 border-t pt-4 select-none">
                            Total numbers: {numbers.length}
                        </div>
                    </>
                ) : (
                    <p className="text-center text-gray-500 py-4 select-none">
                        No numbers in the list yet.
                    </p>
                )}
            </div>
        </div>
    );
};

export default ListView;