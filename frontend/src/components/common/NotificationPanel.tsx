import React from 'react';
import { NotificationItem } from '../../types';
import { Bell, AlertTriangle, CheckCircle, Info } from 'lucide-react';

interface NotificationPanelProps {
  notifications: NotificationItem[];
}

export const NotificationPanel: React.FC<NotificationPanelProps> = ({ notifications }) => {
  const getIcon = (type: string) => {
    switch (type) {
      case 'WARNING':
      case 'ALERT':
      case 'MAINTENANCE_DUE':
        return <AlertTriangle className="w-5 h-5 text-amber-400" />;
      case 'SUCCESS':
        return <CheckCircle className="w-5 h-5 text-emerald-400" />;
      default:
        return <Info className="w-5 h-5 text-blue-400" />;
    }
  };

  return (
    <div className="bg-cat-cardBg border border-cat-border rounded-xl p-5 shadow-lg space-y-4">
      <div className="flex items-center justify-between border-b border-cat-border pb-3">
        <h3 className="font-bold text-white text-base flex items-center gap-2">
          <Bell className="w-4 h-4 text-cat-yellow" />
          Alerts & Notifications
        </h3>
        <span className="text-xs bg-cat-yellow/20 text-cat-yellow px-2 py-0.5 rounded font-semibold">
          {notifications.length} New
        </span>
      </div>

      <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
        {notifications.length === 0 ? (
          <p className="text-sm text-cat-textMuted text-center py-4">No unread notifications</p>
        ) : (
          notifications.map((item) => (
            <div
              key={item.id}
              className="p-3 bg-cat-black/60 border border-cat-border rounded-lg flex items-start space-x-3 hover:border-cat-yellow/40 transition-colors"
            >
              <div className="mt-0.5">{getIcon(item.type)}</div>
              <div className="flex-1">
                <h4 className="text-sm font-semibold text-white">{item.title}</h4>
                <p className="text-xs text-gray-300 mt-1">{item.message}</p>
                <span className="text-[10px] text-cat-textMuted mt-1 block">{item.createdAt}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
