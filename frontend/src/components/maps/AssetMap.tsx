import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { MapMarker } from '../../types';
import L from 'leaflet';

// Fix Leaflet Default Icon Path Issues in React
import iconUrl from 'leaflet/dist/images/marker-icon.png';
import iconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png';
import shadowUrl from 'leaflet/dist/images/marker-shadow.png';

const customIcon = L.icon({
  iconUrl,
  iconRetinaUrl,
  shadowUrl,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

interface AssetMapProps {
  markers: MapMarker[];
  center?: [number, number];
  zoom?: number;
}

export const AssetMap: React.FC<AssetMapProps> = ({
  markers,
  center = [37.7749, -122.4194],
  zoom = 10,
}) => {
  return (
    <div className="w-full h-full min-h-[400px] rounded-xl overflow-hidden border border-cat-border shadow-xl">
      <MapContainer center={center} zoom={zoom} scrollWheelZoom={true}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {markers.map((marker) => (
          <Marker key={marker.id} position={[marker.lat, marker.lng]} icon={customIcon}>
            <Popup>
              <div className="p-1 text-cat-black">
                <h4 className="font-bold text-sm">{marker.title}</h4>
                <p className="text-xs text-gray-600 mt-1">Status: {marker.status}</p>
                {marker.details && <p className="text-xs mt-1 font-mono">{marker.details}</p>}
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};
