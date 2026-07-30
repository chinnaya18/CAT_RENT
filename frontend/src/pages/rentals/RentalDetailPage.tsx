import React from 'react';
import { useParams } from 'react-router-dom';
import { Badge } from '../../components/common/Badge';

export const RentalDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-black text-white">Rental Agreement RNT-2026-8801</h1>
          <p className="text-xs text-cat-textMuted mt-1">Lease ID: #{id || 1}</p>
        </div>
        <Badge status="ACTIVE" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-cat-cardBg border border-cat-border rounded-xl p-5 space-y-3 text-xs text-gray-300">
          <h3 className="font-bold text-white text-sm border-b border-cat-border pb-2">Customer & Site</h3>
          <p><strong className="text-cat-textMuted">Company:</strong> Apex Excavation LLC</p>
          <p><strong className="text-cat-textMuted">Site Address:</strong> 500 Howard Street, San Francisco, CA</p>
          <p><strong className="text-cat-textMuted">Tax ID:</strong> TX-9918231</p>
        </div>

        <div className="bg-cat-cardBg border border-cat-border rounded-xl p-5 space-y-3 text-xs text-gray-300">
          <h3 className="font-bold text-white text-sm border-b border-cat-border pb-2">Equipment Asset</h3>
          <p><strong className="text-cat-textMuted">Model:</strong> CAT 320 Next Gen Hydraulic Excavator</p>
          <p><strong className="text-cat-textMuted">Serial Number:</strong> CAT-320-9981</p>
          <p><strong className="text-cat-textMuted">Billing Rate:</strong> $450.00 / day</p>
        </div>
      </div>
    </div>
  );
};
