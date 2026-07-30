import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'outline';
  size?: 'sm' | 'md' | 'lg';
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  ...props
}) => {
  const baseClasses = 'font-bold rounded-lg transition-all focus:outline-none flex items-center justify-center space-x-2';

  const variantClasses = {
    primary: 'bg-cat-yellow text-cat-black hover:bg-cat-yellowHover shadow-md shadow-cat-yellow/10',
    secondary: 'bg-cat-accentGray text-white hover:bg-cat-border border border-cat-border',
    danger: 'bg-rose-600 text-white hover:bg-rose-700',
    outline: 'border border-cat-yellow text-cat-yellow hover:bg-cat-yellow/10',
  };

  const sizeClasses = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  };

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
