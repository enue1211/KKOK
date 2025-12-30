
import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  // Additional props if needed
}

const Input: React.FC<InputProps> = ({ className, ...props }) => {
  return (
    <input
      className={`
        w-full p-3 rounded-lg border-2 border-indigo-300
        focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200
        text-gray-900 text-lg
        transition duration-200 ease-in-out
        ${className || ''}
      `}
      {...props}
    />
  );
};

export default Input;
