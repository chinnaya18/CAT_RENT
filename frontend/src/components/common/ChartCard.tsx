import React from 'react';

interface ChartCardProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export const ChartCard: React.FC<ChartCardProps> = ({ title, subtitle, children }) => {
  return (
    <div className="bg-cat-cardBg border border-cat-border rounded-xl p-5 shadow-lg">
      <div className="mb-4">
        <h3 className="text-base font-bold text-white tracking-wide">{title}</h3>
        {subtitle && <p className="text-xs text-cat-textMuted mt-0.5">{subtitle}</p>}
      </div>
      <div className="w-full h-64">{children}</div>
    </div>
  );
};
