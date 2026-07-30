import React from 'react';
import { LucideIcon } from 'lucide-react';

interface DashboardCardProps {
  title: string;
  value: string | number;
  change?: string;
  isPositive?: boolean;
  icon: LucideIcon;
}

export const DashboardCard: React.FC<DashboardCardProps> = ({
  title,
  value,
  change,
  isPositive = true,
  icon: Icon,
}) => {
  return (
    <div className="bg-cat-cardBg border border-cat-border rounded-xl p-5 shadow-lg flex items-center justify-between">
      <div>
        <p className="text-xs font-medium text-cat-textMuted uppercase tracking-wider">{title}</p>
        <h3 className="text-2xl font-extrabold text-white mt-1">{value}</h3>
        {change && (
          <p className={`text-xs mt-2 font-medium ${isPositive ? 'text-emerald-400' : 'text-rose-400'}`}>
            {isPositive ? '↑' : '↓'} {change} vs last month
          </p>
        )}
      </div>
      <div className="p-3 bg-cat-black rounded-lg border border-cat-border text-cat-yellow">
        <Icon className="w-6 h-6" />
      </div>
    </div>
  );
};
