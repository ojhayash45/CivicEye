import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { Issue } from '../types';
import { useEffect } from 'react';

// Fix for default marker icons in Leaflet with Vite
// @ts-ignore
import icon from 'leaflet/dist/images/marker-icon.png';
// @ts-ignore
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

interface MapViewProps {
  issues: Issue[];
  center?: [number, number];
  zoom?: number;
}

const getSeverityColor = (severity: number) => {
  if (severity >= 8) return '#E74C3C'; // Red
  if (severity >= 6) return '#F39C12'; // Orange
  if (severity >= 4) return '#F1C40F'; // Yellow
  return '#2ECC71'; // Green
};

export default function MapView({ issues, center = [12.9716, 77.5946], zoom = 12 }: MapViewProps) {
  return (
    <div className="h-full w-full rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm">
      <MapContainer center={center} zoom={zoom} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {issues.map((issue) => (
          <Marker 
            key={issue.id} 
            position={[issue.latitude, issue.longitude]}
            icon={L.divIcon({
              className: 'custom-div-icon',
              html: `<div style="background-color: ${getSeverityColor(issue.severity)}; width: 12px; height: 12px; border-radius: 50%; border: 2px solid white; box-shadow: 0 0 5px rgba(0,0,0,0.3);"></div>`,
              iconSize: [12, 12],
              iconAnchor: [6, 6]
            })}
          >
            <Popup>
              <div className="p-1">
                <h3 className="font-bold text-slate-900">{issue.type}</h3>
                <p className="text-xs text-slate-500 mb-1">{issue.id}</p>
                <div className="flex flex-col gap-1 mt-2">
                  <span className="text-[10px] uppercase font-bold text-slate-400">Status</span>
                  <span className="text-xs font-medium">{issue.status}</span>
                  <span className="text-[10px] uppercase font-bold text-slate-400 mt-1">Department</span>
                  <span className="text-xs font-medium">{issue.department}</span>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
