import React from 'react';
import { STATUS_COLORS } from '../../utils/constants';
import { EquipmentStatus } from '../../types';

interface BadgeProps {
  status: EquipmentStatus | string;
  text?: string;
}

export const Badge: React.FC<BadgeProps> = ({ status, text }) => {
  const colorClass = STATUS_COLORS[status as EquipmentStatus] || 'bg-gray-500/10 text-gray-400 border-gray-500/20';

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${colorClass}`}
    >
      {text || status}
    </span>
  );
};
