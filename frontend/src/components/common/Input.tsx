import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input: React.FC<InputProps> = ({ label, error, className = '', ...props }) => {
  return (
    <div className="space-y-1.5 w-full">
      {label && <label className="block text-xs font-semibold text-gray-300">{label}</label>}
      <input
        className={`w-full bg-cat-black border ${
          error ? 'border-rose-500' : 'border-cat-border'
        } rounded-lg px-4 py-2 text-sm text-white placeholder-cat-textMuted focus:outline-none focus:border-cat-yellow transition-all ${className}`}
        {...props}
      />
      {error && <p className="text-xs text-rose-400 font-medium">{error}</p>}
    </div>
  );
};
