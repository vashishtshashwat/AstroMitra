import React from 'react';

const Input = ({ label, error, className = '', ...props }) => {
    return (
        <div className="w-full">
            {label && (
                <label className="block text-sm font-medium text-gray-300 mb-1.5 ml-1">
                    {label}
                </label>
            )}
            <input
                className={`w-full px-4 py-3 rounded-xl glass-input transition-all duration-200 placeholder-gray-500 ${error ? 'border-red-500 focus:border-red-500' : ''} ${className}`}
                {...props}
            />
            {error && (
                <p className="mt-1 text-sm text-red-400 ml-1">{error}</p>
            )}
        </div>
    );
};

export default Input;
