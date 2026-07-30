import React from 'react';
import { DataTable, Column } from '../../components/common/DataTable';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import { Rental } from '../../types';
import { useNavigate } from 'react-router-dom';

const mockRentals: Rental[] = [
  {
    id: 1,
    rentalCode: 'RNT-2026-8801',
    customerId: 10,
    customerCompanyName: 'Apex Excavation LLC',
    equipmentId: 1,
    equipmentModelName: 'CAT 320 Next Gen Excavator',
    siteId: 1,
    siteName: 'Downtown Highrise Site',
    startDate: '2026-07-01',
    endDate: '2026-08-01',
    status: 'ACTIVE',
    totalCost: 13500.0,
  },
];

export const RentalListPage: React.FC = () => {
  const navigate = useNavigate();

  const columns: Column<Rental>[] = [
    { header: 'Rental Code', accessor: 'rentalCode' },
    { header: 'Customer', accessor: 'customerCompanyName' },
    { header: 'Equipment', accessor: 'equipmentModelName' },
    { header: 'Site Location', accessor: 'siteName' },
    { header: 'Start Date', accessor: 'startDate' },
    { header: 'End Date', accessor: 'endDate' },
    {
      header: 'Status',
      accessor: (item) => <Badge status={item.status} />,
    },
    { header: 'Total Cost', accessor: (item) => `$${item.totalCost}` },
    {
      header: 'Action',
      accessor: (item) => (
        <Button size="sm" variant="secondary" onClick={() => navigate(`/rentals/${item.id}`)}>
          Details
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-black text-white">Rental Leases</h1>
          <p className="text-xs text-cat-textMuted mt-1">Manage active rental bookings and lease agreements</p>
        </div>
        <Button>+ New Booking</Button>
      </div>

      <DataTable columns={columns} data={mockRentals} />
    </div>
  );
};
