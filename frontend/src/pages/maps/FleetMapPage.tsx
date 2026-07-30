import React from 'react';
import { AssetMap } from '../../components/maps/AssetMap';
import { MapMarker } from '../../types';

const mockFleetMarkers: MapMarker[] = [
  { id: 1, title: 'CAT 320 Excavator', lat: 37.7749, lng: -122.4194, status: 'AVAILABLE', details: 'San Francisco Hub' },
  { id: 2, title: 'CAT D6 Dozer', lat: 37.7833, lng: -122.4167, status: 'RENTED', details: 'Apex Construction Site' },
  { id: 3, title: 'CAT 950 Wheel Loader', lat: 37.7650, lng: -122.4200, status: 'MAINTENANCE', details: 'Dealer Service Bay' },
];

export const FleetMapPage: React.FC = () => {
  return (
    <div className="space-y-6 flex flex-col h-[calc(100vh-7rem)]">
      <div>
        <h1 className="text-2xl font-black text-white">Live Fleet GPS Telemetry Map</h1>
        <p className="text-xs text-cat-textMuted mt-1">Real-time OpenStreetMap tracking of all registered CAT equipment</p>
      </div>

      <div className="flex-1 w-full min-h-[500px]">
        <AssetMap markers={mockFleetMarkers} center={[37.7749, -122.4194]} zoom={12} />
      </div>
    </div>
  );
};
