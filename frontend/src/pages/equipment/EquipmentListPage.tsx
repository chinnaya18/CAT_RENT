import React, { useState } from 'react';
import { DataTable, Column } from '../../components/common/DataTable';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import { QRGeneratorModal } from '../../components/qr/QRGeneratorModal';
import { Equipment } from '../../types';
import { QrCode, Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const mockEquipmentList: Equipment[] = [
  {
    id: 1,
    serialNumber: 'CAT-320-9981',
    modelName: 'CAT 320 Next Gen Hydraulic Excavator',
    equipmentTypeId: 101,
    equipmentCategoryName: 'Excavator',
    dealerId: 201,
    dealershipName: 'Pacific CAT Machinery',
    status: 'AVAILABLE',
    currentLatitude: 37.7749,
    currentLongitude: -122.4194,
    totalHoursOperated: 1240.5,
    fuelLevelPercent: 85.0,
    dailyRate: 450.0,
  },
  {
    id: 2,
    serialNumber: 'CAT-D6-4412',
    modelName: 'CAT D6 Medium Dozer',
    equipmentTypeId: 102,
    equipmentCategoryName: 'Dozer',
    dealerId: 201,
    dealershipName: 'Pacific CAT Machinery',
    status: 'RENTED',
    currentLatitude: 37.7833,
    currentLongitude: -122.4167,
    totalHoursOperated: 890.2,
    fuelLevelPercent: 62.0,
    dailyRate: 600.0,
  },
];

export const EquipmentListPage: React.FC = () => {
  const navigate = useNavigate();
  const [selectedQRAsset, setSelectedQRAsset] = useState<Equipment | null>(null);

  const columns: Column<Equipment>[] = [
    { header: 'Serial #', accessor: 'serialNumber' },
    { header: 'Model', accessor: 'modelName' },
    { header: 'Category', accessor: 'equipmentCategoryName' },
    {
      header: 'Status',
      accessor: (item) => <Badge status={item.status} />,
    },
    { header: 'Operating Hours', accessor: (item) => `${item.totalHoursOperated} hrs` },
    { header: 'Fuel', accessor: (item) => `${item.fuelLevelPercent}%` },
    { header: 'Daily Rate', accessor: (item) => `$${item.dailyRate}/day` },
    {
      header: 'Actions',
      accessor: (item) => (
        <div className="flex space-x-2">
          <Button size="sm" variant="secondary" onClick={() => navigate(`/equipment/${item.id}`)}>
            <Eye className="w-3.5 h-3.5 mr-1" /> View
          </Button>
          <Button size="sm" variant="outline" onClick={() => setSelectedQRAsset(item)}>
            <QrCode className="w-3.5 h-3.5" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-black text-white">Equipment Asset Fleet</h1>
          <p className="text-xs text-cat-textMuted mt-1">Browse, filter, and track Caterpillar equipment units</p>
        </div>
        <Button>+ Add Equipment Asset</Button>
      </div>

      <DataTable columns={columns} data={mockEquipmentList} />

      {selectedQRAsset && (
        <QRGeneratorModal
          isOpen={!!selectedQRAsset}
          onClose={() => setSelectedQRAsset(null)}
          equipmentId={selectedQRAsset.id}
          modelName={selectedQRAsset.modelName}
        />
      )}
    </div>
  );
};
