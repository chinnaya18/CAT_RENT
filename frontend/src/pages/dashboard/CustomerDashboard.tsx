import React from 'react';
import { DashboardCard } from '../../components/common/DashboardCard';
import { Truck, Clock, Fuel, Wrench } from 'lucide-react';

export const CustomerDashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-white tracking-wide">Customer Rental Dashboard</h1>
        <p className="text-xs text-cat-textMuted mt-1">Track your active heavy equipment rentals and fuel efficiency</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <DashboardCard title="Active Equipment Leases" value="4 Units" icon={Truck} />
        <DashboardCard title="Total Operating Hours" value="342.5 hrs" icon={Clock} />
        <DashboardCard title="Avg Fuel Consumption" value="84.2%" icon={Fuel} />
        <DashboardCard title="Upcoming Maintenance" value="1 Scheduled" icon={Wrench} />
      </div>
    </div>
  );
};
