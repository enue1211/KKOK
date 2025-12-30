
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ children, className, disabled, ...props }) => {
  return (
    <button
      className={`
        px-6 py-3 rounded-full font-bold text-lg
        bg-indigo-600 text-white
        hover:bg-indigo-700
        focus:outline-none focus:ring-4 focus:ring-indigo-300
        transition duration-200 ease-in-out
        ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
        ${className || ''}
      `}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
