import React from 'react';
import { ChartCard } from '../../components/common/ChartCard';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';

const reportData = [
  { category: 'Excavators', revenue: 45000 },
  { category: 'Dozers', revenue: 62000 },
  { category: 'Wheel Loaders', revenue: 38000 },
  { category: 'Motor Graders', revenue: 29000 },
];

export const ReportsPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-white">Fleet Analytics & Reports</h1>
        <p className="text-xs text-cat-textMuted mt-1">Generate demand forecasts and financial utilization summaries</p>
      </div>

      <ChartCard title="Revenue Distribution by Asset Category" subtitle="Cumulative quarterly rental earnings">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={reportData}>
            <XAxis dataKey="category" stroke="#6B7280" fontSize={12} />
            <YAxis stroke="#6B7280" fontSize={12} />
            <Tooltip contentStyle={{ backgroundColor: '#1A1A1A', borderColor: '#333' }} />
            <Bar dataKey="revenue" fill="#FFCD00" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  );
};
