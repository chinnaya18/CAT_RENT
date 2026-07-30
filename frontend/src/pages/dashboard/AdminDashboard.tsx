import React from 'react';
import { DashboardCard } from '../../components/common/DashboardCard';
import { ChartCard } from '../../components/common/ChartCard';
import { Truck, FileText, DollarSign, Activity } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, BarChart, Bar } from 'recharts';

const fleetData = [
  { month: 'Jan', activeUnits: 45, revenue: 120000 },
  { month: 'Feb', activeUnits: 52, revenue: 145000 },
  { month: 'Mar', activeUnits: 60, revenue: 180000 },
  { month: 'Apr', activeUnits: 75, revenue: 210000 },
  { month: 'May', activeUnits: 88, revenue: 260000 },
  { month: 'Jun', activeUnits: 95, revenue: 290000 },
];

export const AdminDashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-white tracking-wide">CAT Global Fleet Executive Dashboard</h1>
        <p className="text-xs text-cat-textMuted mt-1">Real-time enterprise analytics and fleet telemetry</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <DashboardCard title="Total Fleet Assets" value="1,248" change="12%" icon={Truck} />
        <DashboardCard title="Active Rentals" value="842" change="8%" icon={FileText} />
        <DashboardCard title="Monthly Revenue" value="$290,000" change="18%" icon={DollarSign} />
        <DashboardCard title="Avg Utilization Rate" value="87.4%" change="4%" icon={Activity} />
      </div>

      {/* Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Rental Revenue Growth" subtitle="Monthly financial breakdown ($USD)">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={fleetData}>
              <defs>
                <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#FFCD00" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#FFCD00" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" stroke="#6B7280" fontSize={12} />
              <YAxis stroke="#6B7280" fontSize={12} />
              <Tooltip contentStyle={{ backgroundColor: '#1A1A1A', borderColor: '#333' }} />
              <Area type="monotone" dataKey="revenue" stroke="#FFCD00" fillOpacity={1} fill="url(#colorRev)" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Active Rented Units" subtitle="Units deployed across active sites">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={fleetData}>
              <XAxis dataKey="month" stroke="#6B7280" fontSize={12} />
              <YAxis stroke="#6B7280" fontSize={12} />
              <Tooltip contentStyle={{ backgroundColor: '#1A1A1A', borderColor: '#333' }} />
              <Bar dataKey="activeUnits" fill="#FFCD00" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  );
};
