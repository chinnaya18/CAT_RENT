import React from 'react';
import { NotificationPanel } from '../../components/common/NotificationPanel';
import { NotificationItem } from '../../types';

const mockNotifications: NotificationItem[] = [
  {
    id: 1,
    userId: 1,
    title: 'Scheduled Maintenance Due',
    message: 'CAT 320 (CAT-320-9981) requires 250-hour hydraulic fluid service.',
    type: 'MAINTENANCE_DUE',
    isRead: false,
    createdAt: '2 hours ago',
  },
  {
    id: 2,
    userId: 1,
    title: 'Rental Booking Approved',
    message: 'Booking RNT-2026-8801 has been approved by Pacific CAT Machinery.',
    type: 'SUCCESS',
    isRead: false,
    createdAt: '5 hours ago',
  },
];

export const NotificationsPage: React.FC = () => {
  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-black text-white">System Notifications & Telemetry Alerts</h1>
        <p className="text-xs text-cat-textMuted mt-1">Real-time alerts for fleet maintenance and rental status</p>
      </div>

      <NotificationPanel notifications={mockNotifications} />
    </div>
  );
};
