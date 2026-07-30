import React from 'react';
import { DashboardCard } from '../../components/common/DashboardCard';
import { Building2, CheckCircle2, Wrench, AlertCircle } from 'lucide-react';

export const DealerDashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-white tracking-wide">Dealership Operations Dashboard</h1>
        <p className="text-xs text-cat-textMuted mt-1">Manage dealer equipment inventory, service logs, and availability</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <DashboardCard title="Dealership Inventory" value="48 Units" icon={Building2} />
        <DashboardCard title="Available For Rent" value="18 Units" icon={CheckCircle2} />
        <DashboardCard title="In Service / Repair" value="6 Units" icon={Wrench} />
        <DashboardCard title="Action Alerts" value="2 Critical" icon={AlertCircle} />
      </div>
    </div>
  );
};
