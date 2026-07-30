import React from 'react';
import { useParams } from 'react-router-dom';
import { Badge } from '../../components/common/Badge';
import { AssetMap } from '../../components/maps/AssetMap';
import { Truck, Clock, Fuel, Wrench } from 'lucide-react';

export const EquipmentDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <div className="flex items-center space-x-3">
            <h1 className="text-2xl font-black text-white">CAT 320 Next Gen Hydraulic Excavator</h1>
            <Badge status="AVAILABLE" />
          </div>
          <p className="text-xs text-cat-textMuted mt-1">Serial Number: CAT-320-9981 | Asset ID: #{id || 1}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="p-4 bg-cat-cardBg border border-cat-border rounded-xl">
          <p className="text-xs text-cat-textMuted font-medium">Daily Rate</p>
          <p className="text-xl font-extrabold text-cat-yellow mt-1">$450.00 / day</p>
        </div>
        <div className="p-4 bg-cat-cardBg border border-cat-border rounded-xl flex items-center justify-between">
          <div>
            <p className="text-xs text-cat-textMuted font-medium">Total Hours</p>
            <p className="text-xl font-extrabold text-white mt-1">1,240.5 hrs</p>
          </div>
          <Clock className="w-8 h-8 text-cat-yellow opacity-80" />
        </div>
        <div className="p-4 bg-cat-cardBg border border-cat-border rounded-xl flex items-center justify-between">
          <div>
            <p className="text-xs text-cat-textMuted font-medium">Fuel Tank</p>
            <p className="text-xl font-extrabold text-emerald-400 mt-1">85% Full</p>
          </div>
          <Fuel className="w-8 h-8 text-emerald-400 opacity-80" />
        </div>
        <div className="p-4 bg-cat-cardBg border border-cat-border rounded-xl flex items-center justify-between">
          <div>
            <p className="text-xs text-cat-textMuted font-medium">Health Score</p>
            <p className="text-xl font-extrabold text-blue-400 mt-1">98/100</p>
          </div>
          <Wrench className="w-8 h-8 text-blue-400 opacity-80" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-cat-cardBg border border-cat-border rounded-xl p-5">
          <h3 className="font-bold text-white mb-3">Live Asset Telemetry GPS</h3>
          <div className="h-80">
            <AssetMap
              markers={[
                {
                  id: 1,
                  title: 'CAT 320 Next Gen',
                  lat: 37.7749,
                  lng: -122.4194,
                  status: 'AVAILABLE',
                  details: 'Lat: 37.7749, Lng: -122.4194',
                },
              ]}
            />
          </div>
        </div>

        <div className="bg-cat-cardBg border border-cat-border rounded-xl p-5 space-y-4">
          <h3 className="font-bold text-white border-b border-cat-border pb-2">Technical Specifications</h3>
          <div className="text-xs space-y-2 text-gray-300">
            <div className="flex justify-between py-1 border-b border-cat-border/40">
              <span className="text-cat-textMuted">Engine Power</span>
              <span className="font-semibold text-white">174 hp (130 kW)</span>
            </div>
            <div className="flex justify-between py-1 border-b border-cat-border/40">
              <span className="text-cat-textMuted">Operating Weight</span>
              <span className="font-semibold text-white">49,600 lb (22,500 kg)</span>
            </div>
            <div className="flex justify-between py-1 border-b border-cat-border/40">
              <span className="text-cat-textMuted">Max Digging Depth</span>
              <span className="font-semibold text-white">22 ft 1 in (6,720 mm)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
